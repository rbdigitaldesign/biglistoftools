import { useEffect, useRef, useState, useMemo, useCallback } from 'react';
import * as d3 from 'd3';
import { Tool, CATEGORY_COLORS } from '@/data/seedData';

interface Props {
  tools: Tool[];
  searchQuery: string;
}

interface TreeNode {
  name: string;
  nodeType: 'root' | 'category' | 'tool';
  description?: string;
  category?: string;
  link?: string;
  children?: TreeNode[];
}

const ConceptMap = ({ tools, searchQuery }: Props) => {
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

  const treeData = useMemo((): TreeNode => {
    const grouped: Record<string, Tool[]> = {};
    tools.forEach(t => {
      if (!grouped[t.category]) grouped[t.category] = [];
      grouped[t.category].push(t);
    });
    return {
      name: 'AI Tools',
      nodeType: 'root',
      children: Object.entries(grouped)
        .sort(([a], [b]) => a.localeCompare(b))
        .map(([cat, catTools]) => ({
          name: cat,
          nodeType: 'category' as const,
          category: cat,
          children: collapsed.has(cat) ? undefined : catTools.map(t => ({
            name: t.name,
            nodeType: 'tool' as const,
            description: t.description,
            category: cat,
            link: t.link,
          })),
        })),
    };
  }, [tools, collapsed]);

  const { nodes, links } = useMemo(() => {
    const root = d3.hierarchy(treeData);
    const radius = Math.min(dimensions.width, dimensions.height) * 0.38;

    // Count total visible leaf nodes for better separation
    const totalLeaves = root.leaves().length;
    const minSep = totalLeaves > 30 ? 0.6 : 0.8;

    const layout = d3.tree<TreeNode>()
      .size([2 * Math.PI, radius])
      .separation((a, b) => {
        if (a.parent === b.parent) return 1;
        // Give more space between different categories
        return 2.5 / Math.max(a.depth, 1);
      });
    layout(root as any);
    root.each((node: any) => {
      if (node.depth === 0) node.y = 0;
      else if (node.depth === 1) node.y = radius * 0.4;
      else node.y = radius * 1.05;
    });
    return { nodes: root.descendants(), links: root.links() };
  }, [treeData, dimensions]);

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

  const project = useCallback((angle: number, r: number): [number, number] => {
    return [r * Math.cos(angle - Math.PI / 2), r * Math.sin(angle - Math.PI / 2)];
  }, []);

  const isMatch = useCallback((name: string) => {
    if (!searchQuery) return true;
    return name.toLowerCase().includes(searchQuery.toLowerCase());
  }, [searchQuery]);

  const toggleCollapse = useCallback((cat: string) => {
    setCollapsed(prev => {
      const next = new Set(prev);
      next.has(cat) ? next.delete(cat) : next.add(cat);
      return next;
    });
  }, []);

  const linkPathGen = useMemo(() => {
    return (d3.linkRadial() as any).angle((d: any) => d.x).radius((d: any) => d.y);
  }, []);

  const handleNodeClick = useCallback((d: TreeNode) => {
    if (d.nodeType === 'category') {
      toggleCollapse(d.name);
    } else if (d.nodeType === 'tool' && d.link) {
      window.open(d.link, '_blank', 'noopener,noreferrer');
    }
  }, [toggleCollapse]);

  return (
    <div ref={containerRef} className="w-full h-full relative">
      <svg ref={svgRef} width={dimensions.width} height={dimensions.height} className="cursor-grab active:cursor-grabbing">
        <g ref={gRef}>
          {links.map((link, i) => {
            const targetData = link.target.data as TreeNode;
            const cat = targetData.category || targetData.name;
            const color = CATEGORY_COLORS[cat]?.color || '#94a3b8';
            const targetMatch = isMatch(targetData.name);
            const hasMatchingChild = targetData.nodeType === 'category' && nodes.some(n => {
              const nd = n.data as TreeNode;
              return nd.category === targetData.name && nd.nodeType === 'tool' && isMatch(nd.name);
            });
            const opacity = (!searchQuery || targetMatch || hasMatchingChild) ? 0.3 : 0.06;
            return (
              <path
                key={i}
                d={linkPathGen(link as any) || ''}
                fill="none"
                stroke={color}
                strokeWidth={(link.source as any).depth === 0 ? 2.5 : 1.2}
                opacity={opacity}
                style={{ transition: 'opacity 0.3s' }}
              />
            );
          })}

          {nodes.map((node, i) => {
            const d = node.data as TreeNode;
            const n = node as any;
            const [cx, cy] = project(n.x, n.y);
            const cat = d.category || d.name;
            const catColor = CATEGORY_COLORS[cat];
            const isRoot = d.nodeType === 'root';
            const isCategory = d.nodeType === 'category';
            const isTool = d.nodeType === 'tool';
            const r = isRoot ? 42 : isCategory ? 20 : 12;
            const fill = isRoot ? '#1e293b' : isCategory ? (catColor?.color || '#64748b') : (catColor?.light || '#e2e8f0');
            const match = isMatch(d.name);
            const hasCatMatch = isCategory && nodes.some(nd => {
              const ndd = nd.data as TreeNode;
              return ndd.category === d.name && ndd.nodeType === 'tool' && isMatch(ndd.name);
            });
            const opacity = (!searchQuery || match || isRoot || hasCatMatch) ? 1 : 0.12;
            const angle = (n.x * 180 / Math.PI) - 90;
            const flip = n.x >= Math.PI;
            const isHovered = hoveredNode === d.name;
            const hasLink = isTool && d.link;

            return (
              <g
                key={i}
                transform={`translate(${cx},${cy})`}
                opacity={opacity}
                style={{ transition: 'opacity 0.3s' }}
                className={hasLink ? 'cursor-pointer' : isCategory ? 'cursor-pointer' : 'cursor-default'}
                onClick={() => handleNodeClick(d)}
                onMouseEnter={(e) => {
                  setHoveredNode(d.name);
                  if (d.description || isCategory) {
                    const svgRect = svgRef.current!.getBoundingClientRect();
                    setTooltip({
                      x: e.clientX - svgRect.left,
                      y: e.clientY - svgRect.top - 10,
                      title: d.name,
                      text: d.description || `Click to ${collapsed.has(d.name) ? 'expand' : 'collapse'}`,
                      link: d.link,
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
                  r={r}
                  fill={fill}
                  stroke={isHovered ? '#0f172a' : isRoot ? 'rgba(255,255,255,0.1)' : isCategory ? 'rgba(255,255,255,0.25)' : 'rgba(0,0,0,0.08)'}
                  strokeWidth={isHovered ? 2.5 : 1.5}
                  style={{ transition: 'stroke-width 0.2s, stroke 0.2s' }}
                />
                {isRoot && (
                  <text textAnchor="middle" dy="0.35em" fill="#fff" fontSize={13} fontWeight={700} className="pointer-events-none select-none" fontFamily="system-ui, sans-serif">
                    AI Tools
                  </text>
                )}
                {!isRoot && (
                  <text
                    transform={`rotate(${flip ? angle + 180 : angle})`}
                    dx={flip ? -(r + 6) : r + 6}
                    dy="0.35em"
                    textAnchor={flip ? 'end' : 'start'}
                    fill={isCategory ? (catColor?.color || '#334155') : '#334155'}
                    fontSize={isCategory ? 11 : 9.5}
                    fontWeight={isCategory ? 700 : 400}
                    className="pointer-events-none select-none"
                    fontFamily="system-ui, sans-serif"
                    textDecoration={isTool && isHovered && d.link ? 'underline' : 'none'}
                  >
                    {d.name}
                  </text>
                )}
                {isCategory && (
                  <text textAnchor="middle" dy="0.35em" fill="#fff" fontSize={12} fontWeight={700} className="pointer-events-none select-none">
                    {collapsed.has(d.name) ? '+' : '−'}
                  </text>
                )}
                {searchQuery && match && isTool && (
                  <circle r={r + 4} fill="none" stroke={catColor?.color || '#3b82f6'} strokeWidth={2} opacity={0.6} />
                )}
              </g>
            );
          })}
        </g>
      </svg>

      {tooltip && (
        <div
          className="absolute pointer-events-none bg-card border border-border shadow-lg rounded-lg px-3 py-2 max-w-[250px] z-50"
          style={{ left: tooltip.x, top: tooltip.y, transform: 'translate(-50%, -100%)' }}
        >
          <div className="font-semibold text-xs text-foreground">{tooltip.title}</div>
          {tooltip.text && <div className="text-[11px] text-muted-foreground mt-0.5">{tooltip.text}</div>}
          {tooltip.link && <div className="text-[10px] text-primary mt-1">Click to visit →</div>}
        </div>
      )}
    </div>
  );
};

export default ConceptMap;
