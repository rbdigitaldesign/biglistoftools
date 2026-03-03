import { useEffect, useRef, useState, useMemo, useCallback } from 'react';
import * as d3 from 'd3';
import { Tool, CATEGORY_COLORS, DOMAIN_COLORS } from '@/data/seedData';
import { useApp, ViewMode } from '@/context/AppContext';

interface Props {
  tools: Tool[];
  searchQuery: string;
}

interface MapNode {
  name: string;
  nodeType: 'root' | 'group' | 'tool';
  description?: string;
  groupKey?: string;
  link?: string;
  toolRef?: Tool;
}

const ConceptMap = ({ tools, searchQuery }: Props) => {
  const { viewMode, activeScenario, activeTimeSegment, explorationMode, selectedTool, setSelectedTool, activeImpactTags } = useApp();
  const containerRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const gRef = useRef<SVGGElement>(null);
  const [dimensions, setDimensions] = useState({ width: 1200, height: 800 });
  const [collapsed, setCollapsed] = useState<Set<string>>(new Set());
  const [hoveredNode, setHoveredNode] = useState<string | null>(null);
  const [tooltip, setTooltip] = useState<{ x: number; y: number; title: string; text: string; link?: string } | null>(null);

  useEffect(() => {
    if (!containerRef.current) return;
    const ro = new ResizeObserver(entries => {
      const { width, height } = entries[0].contentRect;
      if (width > 0 && height > 0) setDimensions({ width, height });
    });
    ro.observe(containerRef.current);
    return () => ro.disconnect();
  }, []);

  const colorMap = viewMode === 'domains' ? DOMAIN_COLORS : CATEGORY_COLORS;
  const rootLabel = 'AI Tools';

  // Build groups
  const groups = useMemo(() => {
    const map: Record<string, Tool[]> = {};
    if (viewMode === 'domains') {
      tools.forEach(t => {
        const domains = t.life_domains?.length ? t.life_domains : ['Learning and study'];
        domains.forEach(d => {
          if (!map[d]) map[d] = [];
          if (!map[d].find(x => x.id === t.id)) map[d].push(t);
        });
      });
    } else {
      tools.forEach(t => {
        if (!map[t.category]) map[t.category] = [];
        map[t.category].push(t);
      });
    }
    return map;
  }, [tools, viewMode]);

  // Initialize all groups as collapsed
  useEffect(() => {
    const groupNames = Object.keys(groups);
    if (groupNames.length > 0) {
      setCollapsed(new Set(groupNames));
    }
  }, [viewMode]); // Re-collapse when view mode changes

  // Auto-expand all when impact filters are active
  useEffect(() => {
    if (activeImpactTags.length > 0) {
      setCollapsed(new Set());
    }
  }, [activeImpactTags]);

  // Auto-expand only relevant groups for scenario/day-in-the-life
  useEffect(() => {
    if (explorationMode === 'scenario' && activeScenario) {
      const allGroupNames = Object.keys(groups);
      const toolSet = new Set(activeScenario.tools);
      // Expand groups that contain any of the highlighted tools
      const relevantGroups = new Set(
        allGroupNames.filter(g => groups[g]?.some(t => toolSet.has(t.name)))
      );
      setCollapsed(new Set(allGroupNames.filter(g => !relevantGroups.has(g))));
    } else if (explorationMode === 'day-in-the-life' && activeTimeSegment) {
      const allGroupNames = Object.keys(groups);
      const toolSet = new Set(activeTimeSegment.tools);
      const relevantGroups = new Set(
        allGroupNames.filter(g => groups[g]?.some(t => toolSet.has(t.name)))
      );
      setCollapsed(new Set(allGroupNames.filter(g => !relevantGroups.has(g))));
    } else if (explorationMode === 'browse' && !activeScenario && !activeTimeSegment && activeImpactTags.length === 0 && !searchQuery) {
      setCollapsed(new Set(Object.keys(groups)));
    }
  }, [explorationMode, activeScenario, activeTimeSegment, groups]);

  // When search changes: expand only groups containing matches, or collapse all if cleared
  useEffect(() => {
    if (searchQuery) {
      const allGroupNames = Object.keys(groups);
      const matchingGroups = new Set<string>();
      allGroupNames.forEach(groupName => {
        const groupTools = groups[groupName] || [];
        if (groupTools.some(t => t.name.toLowerCase().includes(searchQuery.toLowerCase()))) {
          matchingGroups.add(groupName);
        }
      });
      // Collapse everything except matching groups
      setCollapsed(new Set(allGroupNames.filter(g => !matchingGroups.has(g))));
    } else {
      // Search cleared — collapse all
      setCollapsed(new Set(Object.keys(groups)));
    }
  }, [searchQuery, groups]);

  const expandAll = useCallback(() => setCollapsed(new Set()), []);
  const collapseAll = useCallback(() => setCollapsed(new Set(Object.keys(groups))), [groups]);
  const allCollapsed = collapsed.size >= Object.keys(groups).length;


  // Highlighted tools/domains based on scenario or day-in-the-life
  const highlightedTools = useMemo(() => {
    if (explorationMode === 'scenario' && activeScenario) return new Set(activeScenario.tools);
    if (explorationMode === 'day-in-the-life' && activeTimeSegment) return new Set(activeTimeSegment.tools);
    return null;
  }, [explorationMode, activeScenario, activeTimeSegment]);

  const highlightedDomains = useMemo(() => {
    if (explorationMode === 'scenario' && activeScenario) return new Set(activeScenario.domains);
    if (explorationMode === 'day-in-the-life' && activeTimeSegment) return new Set(activeTimeSegment.domains);
    return null;
  }, [explorationMode, activeScenario, activeTimeSegment]);

  // Impact tag filtering
  const impactFilteredTools = useMemo(() => {
    if (activeImpactTags.length === 0) return null;
    return new Set(tools.filter(t => t.impact_tags?.some(tag => activeImpactTags.includes(tag))).map(t => t.name));
  }, [tools, activeImpactTags]);

  // Build tree data for D3 (single tool node even if in multiple domains - we use the tree for categories view, and a custom layout for domains)
  // For domains view with multi-parent, we can't use a pure tree. Instead we'll use a radial layout with a force-based approach for shared nodes.
  // Simplification: use the tree layout but deduplicate tool nodes and draw extra links
  
  const isMobile = dimensions.width < 640;

  const { nodePositions, linkData } = useMemo(() => {
    const groupEntries = Object.entries(groups).sort(([a], [b]) => a.localeCompare(b));
    const totalGroups = groupEntries.length;
    const radius = Math.min(dimensions.width, dimensions.height) * 0.38;
    const groupRadius = isMobile ? radius * 0.55 : radius * 0.4;
    const toolRadius = isMobile ? radius * 1.9 : radius * 1.65;

    // Place groups evenly around the circle
    const groupPositions: Record<string, { x: number; y: number; angle: number }> = {};
    groupEntries.forEach(([name], i) => {
      const angle = (i / totalGroups) * 2 * Math.PI - Math.PI / 2;
      groupPositions[name] = {
        x: groupRadius * Math.cos(angle),
        y: groupRadius * Math.sin(angle),
        angle,
      };
    });

    // For tool nodes: if domains view, deduplicate and find average position
    const toolSet = new Map<string, { tool: Tool; groups: string[] }>();
    groupEntries.forEach(([groupName, groupTools]) => {
      groupTools.forEach(t => {
        if (toolSet.has(t.name)) {
          toolSet.get(t.name)!.groups.push(groupName);
        } else {
          toolSet.set(t.name, { tool: t, groups: [groupName] });
        }
      });
    });

    // Place tool nodes in arc segments around their primary group
    const arcPerGroup = (2 * Math.PI) / totalGroups;
    const arcPadding = arcPerGroup * 0.1;

    // Build per-group tool lists — assign each tool to ONE group for positioning
    // For multi-group tools, pick the group where it best fits (fewest tools for balance)
    const groupToolLists: Record<string, string[]> = {};
    groupEntries.forEach(([name]) => { groupToolLists[name] = []; });
    const toolEntries = Array.from(toolSet.entries());

    // First pass: assign single-group tools
    toolEntries.forEach(([name, { groups: toolGroups }]) => {
      if (toolGroups.length === 1) {
        groupToolLists[toolGroups[0]].push(name);
      }
    });
    // Second pass: assign multi-group tools to the group with fewest tools
    toolEntries.forEach(([name, { groups: toolGroups }]) => {
      if (toolGroups.length > 1) {
        const bestGroup = toolGroups.reduce((best, g) =>
          (groupToolLists[g]?.length ?? Infinity) < (groupToolLists[best]?.length ?? Infinity) ? g : best
        , toolGroups[0]);
        groupToolLists[bestGroup].push(name);
      }
    });

    // Track which positioning group each tool was assigned to
    const toolPositionGroup: Record<string, string> = {};
    Object.entries(groupToolLists).forEach(([groupName, tools]) => {
      tools.forEach(toolName => { toolPositionGroup[toolName] = groupName; });
    });

    const toolPositions: Record<string, { x: number; y: number; angle: number }> = {};
    groupEntries.forEach(([groupName], gi) => {
      const groupAngle = (gi / totalGroups) * 2 * Math.PI - Math.PI / 2;
      const toolsInGroup = groupToolLists[groupName];
      const count = toolsInGroup.length;
      if (count === 0) return;
      const usableArc = arcPerGroup - arcPadding * 2;
      toolsInGroup.forEach((toolName, ti) => {
        const offset = count === 1 ? 0 : (ti / (count - 1) - 0.5) * usableArc;
        const angle = groupAngle + offset;
        toolPositions[toolName] = {
          x: toolRadius * Math.cos(angle),
          y: toolRadius * Math.sin(angle),
          angle,
        };
      });
    });

    // Build nodes array
    const nodes: Array<{ name: string; nodeType: 'root' | 'group' | 'tool'; x: number; y: number; angle: number; groupKey?: string; tool?: Tool; isCollapsed?: boolean }> = [];
    nodes.push({ name: rootLabel, nodeType: 'root', x: 0, y: 0, angle: 0 });
    
    groupEntries.forEach(([name]) => {
      nodes.push({
        name,
        nodeType: 'group',
        x: groupPositions[name].x,
        y: groupPositions[name].y,
        angle: groupPositions[name].angle,
        groupKey: name,
        isCollapsed: collapsed.has(name),
      });
    });

    // Only add tools whose positioning group is expanded
    // Filter by search query AND by highlighted tools (scenario/day-in-the-life)
    const searchLower = searchQuery?.toLowerCase() || '';
    const visibleTools = new Set<string>();
    toolEntries.forEach(([name, { tool }]) => {
      const posGroup = toolPositionGroup[name];
      if (!posGroup || collapsed.has(posGroup)) return;
      if (searchQuery && !name.toLowerCase().includes(searchLower)) return;
      if (highlightedTools && !highlightedTools.has(name)) return;
      visibleTools.add(name);
      nodes.push({
        name,
        nodeType: 'tool',
        x: toolPositions[name].x,
        y: toolPositions[name].y,
        angle: toolPositions[name].angle,
        groupKey: posGroup,
        tool,
      });
    });

    // Build links
    const links: Array<{ source: { x: number; y: number }; target: { x: number; y: number }; groupKey: string; isRootLink: boolean; targetName?: string }> = [];
    
    // Root to groups
    groupEntries.forEach(([name]) => {
      links.push({
        source: { x: 0, y: 0 },
        target: groupPositions[name],
        groupKey: name,
        isRootLink: true,
      });
    });

    // Groups to tools — only draw line from the tool's positioning group
    toolEntries.forEach(([name]) => {
      if (!visibleTools.has(name)) return;
      const posGroup = toolPositionGroup[name];
      if (!posGroup || collapsed.has(posGroup)) return;
      links.push({
        source: groupPositions[posGroup],
        target: toolPositions[name],
        groupKey: posGroup,
        isRootLink: false,
        targetName: name,
      });
    });

    return { nodePositions: nodes, linkData: links };
  }, [groups, dimensions, collapsed, rootLabel, isMobile, searchQuery, highlightedTools]);

  useEffect(() => {
    if (!svgRef.current || !gRef.current) return;
    const svg = d3.select(svgRef.current);
    const g = d3.select(gRef.current);
    const zoom = d3.zoom<SVGSVGElement, unknown>()
      .scaleExtent([0.3, 4])
      .on('zoom', ({ transform }) => {
        g.attr('transform', transform.toString());
      });
    svg.call(zoom);
    svg.call(zoom.transform, d3.zoomIdentity.translate(dimensions.width / 2, dimensions.height / 2).scale(0.75));
    return () => { svg.on('.zoom', null); };
  }, [dimensions.width, dimensions.height]);

  const isMatch = useCallback((name: string) => {
    if (!searchQuery) return true;
    return name.toLowerCase().includes(searchQuery.toLowerCase());
  }, [searchQuery]);

  const toggleCollapse = useCallback((group: string) => {
    setCollapsed(prev => {
      const next = new Set(prev);
      next.has(group) ? next.delete(group) : next.add(group);
      return next;
    });
  }, []);

  const isImpactMatch = useCallback((name: string) => {
    return impactFilteredTools ? impactFilteredTools.has(name) : false;
  }, [impactFilteredTools]);

  const getOpacity = useCallback((name: string, nodeType: string, groupKey?: string) => {
    // Search filtering
    if (searchQuery) {
      if (nodeType === 'root') return 1;
      if (nodeType === 'tool' && !isMatch(name)) return 0.08;
      if (nodeType === 'group') {
        const groupTools = groups[name] || [];
        if (!groupTools.some(t => isMatch(t.name)) && !isMatch(name)) return 0.08;
      }
    }
    // Scenario / day-in-the-life highlighting
    if (highlightedTools) {
      if (nodeType === 'tool' && !highlightedTools.has(name)) return 0.08;
      if (nodeType === 'group' && highlightedDomains && !highlightedDomains.has(name)) return 0.08;
    }
    // Impact tag filtering
    if (impactFilteredTools) {
      if (nodeType === 'tool' && !impactFilteredTools.has(name)) return 0.06;
      if (nodeType === 'group') {
        const groupTools = groups[name] || [];
        if (!groupTools.some(t => impactFilteredTools.has(t.name))) return 0.1;
      }
    }
    return 1;
  }, [searchQuery, isMatch, highlightedTools, highlightedDomains, impactFilteredTools, groups]);

  const getLinkOpacity = useCallback((groupKey: string, targetName?: string) => {
    // Tool-to-group links
    if (targetName) {
      if (searchQuery && !isMatch(targetName)) return 0.05;
      if (highlightedTools && !highlightedTools.has(targetName)) return 0.05;
      if (impactFilteredTools && !impactFilteredTools.has(targetName)) return 0.05;
      if (impactFilteredTools && impactFilteredTools.has(targetName)) return 0.85;
      if (highlightedTools && highlightedTools.has(targetName)) return 0.8;
      return 0.55;
    }
    // Root-to-group links
    if (highlightedDomains && !highlightedDomains.has(groupKey)) {
      // Check if any visible tool belongs to this group
      const groupTools = groups[groupKey] || [];
      const hasHighlighted = highlightedTools && groupTools.some(t => highlightedTools.has(t.name));
      return hasHighlighted ? 0.7 : 0.08;
    }
    if (impactFilteredTools) {
      const groupTools = groups[groupKey] || [];
      return groupTools.some(t => impactFilteredTools.has(t.name)) ? 0.7 : 0.08;
    }
    return 0.55;
  }, [searchQuery, isMatch, highlightedDomains, highlightedTools, impactFilteredTools]);

  return (
    <div ref={containerRef} className="w-full h-full relative">
      <svg ref={svgRef} width={dimensions.width} height={dimensions.height} className="cursor-grab active:cursor-grabbing">
        <g ref={gRef}>
          {/* Links */}
          {linkData.map((link, i) => {
            const color = colorMap[link.groupKey]?.color || '#94a3b8';
            const opacity = getLinkOpacity(link.groupKey, link.targetName);
            return (
              <line
                key={i}
                x1={link.source.x}
                y1={link.source.y}
                x2={link.target.x}
                y2={link.target.y}
                stroke={color}
                strokeWidth={link.isRootLink ? 2.5 : 1.2}
                opacity={opacity}
                style={{ transition: 'opacity 0.3s' }}
              />
            );
          })}

          {/* Nodes */}
          {nodePositions.map((node, i) => {
            const isRoot = node.nodeType === 'root';
            const isGroup = node.nodeType === 'group';
            const isTool = node.nodeType === 'tool';
            const isFilterMatch = isTool && impactFilteredTools && isImpactMatch(node.name);
            const r = isRoot ? 42 : isGroup ? 20 : (isFilterMatch ? 10 : 8);
            const catColor = colorMap[node.groupKey || ''];
            const fill = isRoot ? '#1e293b' : isGroup ? (catColor?.color || '#64748b') : (isFilterMatch ? (catColor?.color || '#3b82f6') : (catColor?.light || '#e2e8f0'));
            const opacity = getOpacity(node.name, node.nodeType, node.groupKey);
            const isHovered = hoveredNode === node.name;
            const isSelected = selectedTool?.name === node.name;
            const hasLink = isTool && node.tool?.link;
            const angleDeg = (node.angle * 180 / Math.PI);
            const flip = node.angle > Math.PI / 2 && node.angle < (3 * Math.PI / 2);

            return (
              <g
                key={i}
                transform={`translate(${node.x},${node.y})`}
                opacity={opacity}
                style={{ transition: 'opacity 0.3s' }}
                className={isTool || isGroup || isRoot ? 'cursor-pointer' : 'cursor-default'}
                onClick={() => {
                  if (isRoot) {
                    allCollapsed ? expandAll() : collapseAll();
                  } else if (isGroup) toggleCollapse(node.name);
                  else if (isTool && node.tool) setSelectedTool(node.tool);
                }}
                onMouseEnter={(e) => {
                  setHoveredNode(node.name);
                  if (node.tool?.description || isGroup) {
                    const svgRect = svgRef.current!.getBoundingClientRect();
                    setTooltip({
                      x: e.clientX - svgRect.left,
                      y: e.clientY - svgRect.top - 10,
                      title: node.name,
                      text: node.tool?.description || `Click to ${collapsed.has(node.name) ? 'expand' : 'collapse'}`,
                      link: node.tool?.link,
                    });
                  }
                }}
                onMouseMove={(e) => {
                  if (tooltip) {
                    const svgRect = svgRef.current!.getBoundingClientRect();
                    setTooltip(prev => prev ? { ...prev, x: e.clientX - svgRect.left, y: e.clientY - svgRect.top - 10 } : null);
                  }
                }}
                onMouseLeave={() => { setHoveredNode(null); setTooltip(null); }}
              >
                {isRoot && <circle r={r + 3} fill="rgba(0,0,0,0.1)" cx={2} cy={3} />}
                <circle
                  r={isSelected ? r + 2 : r}
                  fill={fill}
                  stroke={isSelected ? '#0f172a' : isHovered ? '#0f172a' : isRoot ? 'rgba(255,255,255,0.1)' : isGroup ? 'rgba(255,255,255,0.25)' : 'rgba(0,0,0,0.08)'}
                  strokeWidth={isSelected ? 3 : isHovered ? 2.5 : 1.5}
                  style={{ transition: 'stroke-width 0.2s, stroke 0.2s, r 0.2s' }}
                />
                {isRoot && (
                  <text textAnchor="middle" dy="0.35em" fill="#fff" fontSize={13} fontWeight={700} className="pointer-events-none select-none" fontFamily="system-ui, sans-serif">
                    AI Tools
                  </text>
                )}
                {isGroup && (
                  <>
                    <text textAnchor="middle" dy="0.35em" fill="#fff" fontSize={12} fontWeight={700} className="pointer-events-none select-none">
                      {collapsed.has(node.name) ? '+' : '−'}
                    </text>
                    <text
                      transform={`rotate(${flip ? angleDeg + 180 : angleDeg})`}
                      dx={flip ? -(r + 6) : r + 6}
                      dy="0.35em"
                      textAnchor={flip ? 'end' : 'start'}
                      fill={catColor?.color || '#334155'}
                      stroke="white"
                      strokeWidth={4}
                      paintOrder="stroke"
                      fontSize={10}
                      fontWeight={700}
                      className="pointer-events-none select-none"
                      fontFamily="system-ui, sans-serif"
                    >
                      {node.name}
                    </text>
                  </>
                )}
                {isTool && (
                  <text
                    transform={`rotate(${flip ? angleDeg + 180 : angleDeg})`}
                    dx={flip ? -(r + 8) : r + 8}
                    dy="0.35em"
                    textAnchor={flip ? 'end' : 'start'}
                    fill={isFilterMatch ? (catColor?.color || '#1e293b') : '#334155'}
                    stroke="white"
                    strokeWidth={3}
                    paintOrder="stroke"
                    fontSize={isFilterMatch ? 10 : 9}
                    fontWeight={isFilterMatch ? 700 : 400}
                    className="pointer-events-none select-none"
                    fontFamily="system-ui, sans-serif"
                    textDecoration={isHovered && hasLink ? 'underline' : 'none'}
                  >
                    {node.name}
                  </text>
                )}
                {searchQuery && isMatch(node.name) && isTool && (
                  <>
                    <circle r={r + 4} fill="none" stroke={catColor?.color || '#3b82f6'} strokeWidth={2.5} opacity={0.7}>
                      <animate attributeName="r" values={`${r + 3};${r + 7};${r + 3}`} dur="2s" repeatCount="indefinite" />
                      <animate attributeName="opacity" values="0.7;0.2;0.7" dur="2s" repeatCount="indefinite" />
                    </circle>
                    <circle r={r + 2} fill={catColor?.color || '#3b82f6'} opacity={0.15} />
                  </>
                )}
                {isFilterMatch && (
                  <>
                    <circle r={r + 4} fill="none" stroke={catColor?.color || '#3b82f6'} strokeWidth={2} opacity={0.45} />
                    <circle r={r + 7} fill="none" stroke={catColor?.color || '#3b82f6'} strokeWidth={0.8} opacity={0.2} />
                  </>
                )}
              </g>
            );
          })}
        </g>
      </svg>

      {/* Expand/Collapse All button */}
      <button
        onClick={allCollapsed ? expandAll : collapseAll}
        className="absolute bottom-4 right-4 z-40 px-3 py-1.5 bg-card/90 backdrop-blur-sm border border-border rounded-lg shadow-sm text-xs font-medium text-foreground hover:bg-card transition-colors"
      >
        {allCollapsed ? 'Expand All' : 'Collapse All'}
      </button>

      {tooltip && !isMobile && (
        <div
          className="absolute pointer-events-none bg-card border border-border shadow-lg rounded-lg px-3 py-2 max-w-[250px] z-50"
          style={{
            left: Math.max(130, Math.min(tooltip.x, dimensions.width - 130)),
            top: Math.max(60, tooltip.y),
            transform: 'translate(-50%, -100%)',
          }}
        >
          <div className="font-semibold text-xs text-foreground">{tooltip.title}</div>
          {tooltip.text && <div className="text-[11px] text-muted-foreground mt-0.5">{tooltip.text}</div>}
          {tooltip.link && <div className="text-[10px] text-primary mt-1">Click to view details →</div>}
        </div>
      )}
    </div>
  );
};

export default ConceptMap;
