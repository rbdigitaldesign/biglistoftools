import { useState } from 'react';
import { X, ExternalLink, ArrowUpRight, Layers, Lightbulb, Target, ChevronDown, ChevronUp } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { DOMAIN_COLORS, CATEGORY_COLORS } from '@/data/seedData';

const ToolDetailPanel = () => {
  const { selectedTool, setSelectedTool, viewMode } = useApp();
  const [expanded, setExpanded] = useState(true);

  if (!selectedTool) return null;

  const catColor = viewMode === 'domains'
    ? DOMAIN_COLORS[selectedTool.life_domains?.[0] || '']
    : CATEGORY_COLORS[selectedTool.category];

  const accentColor = catColor?.color || 'hsl(var(--primary))';

  return (
    <div className="bg-card/90 backdrop-blur-md border border-border rounded-lg shadow-md overflow-hidden animate-in slide-in-from-top-1 duration-150">
      {/* Accent bar */}
      <div className="h-0.5" style={{ backgroundColor: accentColor }} />

      {/* Header — always visible, acts as toggle */}
      <div className="flex items-center justify-between px-3 py-2 cursor-pointer hover:bg-muted/20 transition-colors" onClick={() => setExpanded(!expanded)}>
        <div className="flex items-center gap-2 min-w-0 flex-1">
          <span className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ backgroundColor: accentColor }} />
          <span className="text-[12px] font-bold text-foreground truncate">{selectedTool.name}</span>
          <span className="text-[10px] text-muted-foreground truncate hidden sm:inline">— {selectedTool.description}</span>
        </div>
        <div className="flex items-center gap-1 flex-shrink-0 ml-2">
          {expanded ? <ChevronUp className="h-3 w-3 text-muted-foreground" /> : <ChevronDown className="h-3 w-3 text-muted-foreground" />}
          <button
            onClick={(e) => { e.stopPropagation(); setSelectedTool(null); }}
            className="w-5 h-5 rounded flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
          >
            <X className="h-3 w-3" />
          </button>
        </div>
      </div>

      {expanded && (
        <div className="border-t border-border px-3 pb-3 pt-2 space-y-3 max-h-[45vh] overflow-y-auto">
          <p className="text-[11px] text-muted-foreground leading-relaxed">{selectedTool.description}</p>

          {selectedTool.link && (
            <a
              href={selectedTool.link}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 px-2 py-1 rounded-md text-[10px] font-semibold transition-colors"
              style={{ backgroundColor: accentColor + '18', color: accentColor }}
            >
              <ArrowUpRight className="h-3 w-3" /> Visit website
            </a>
          )}

          {selectedTool.life_domains && selectedTool.life_domains.length > 0 && (
            <section>
              <div className="flex items-center gap-1 mb-1.5">
                <Layers className="h-3 w-3 text-muted-foreground" />
                <h4 className="text-[10px] font-bold text-foreground uppercase tracking-wider">Where it helps</h4>
              </div>
              <div className="flex flex-wrap gap-1">
                {selectedTool.life_domains.map(d => (
                  <span
                    key={d}
                    className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[9px] font-semibold"
                    style={{
                      backgroundColor: DOMAIN_COLORS[d]?.light || 'hsl(var(--muted))',
                      color: DOMAIN_COLORS[d]?.color || 'hsl(var(--foreground))',
                    }}
                  >
                    <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: DOMAIN_COLORS[d]?.color }} />
                    {d}
                  </span>
                ))}
              </div>
            </section>
          )}

          {selectedTool.student_examples && selectedTool.student_examples.length > 0 && (
            <section>
              <div className="flex items-center gap-1 mb-1.5">
                <Lightbulb className="h-3 w-3 text-muted-foreground" />
                <h4 className="text-[10px] font-bold text-foreground uppercase tracking-wider">When you might use it</h4>
              </div>
              <div className="space-y-1">
                {selectedTool.student_examples.map((ex, i) => (
                  <div key={i} className="flex items-start gap-2 text-[10px] text-muted-foreground bg-muted/30 rounded-md px-2.5 py-1.5">
                    <span className="text-primary font-bold text-[9px]">{i + 1}</span>
                    <span className="leading-relaxed">{ex}</span>
                  </div>
                ))}
              </div>
            </section>
          )}

          {selectedTool.impact_tags && selectedTool.impact_tags.length > 0 && (
            <section>
              <div className="flex items-center gap-1 mb-1.5">
                <Target className="h-3 w-3 text-muted-foreground" />
                <h4 className="text-[10px] font-bold text-foreground uppercase tracking-wider">Impact</h4>
              </div>
              <div className="flex flex-wrap gap-1">
                {selectedTool.impact_tags.map(tag => (
                  <span key={tag} className="px-2 py-0.5 rounded-md bg-primary/10 text-primary text-[9px] font-semibold">
                    {tag}
                  </span>
                ))}
              </div>
            </section>
          )}

          <div className="text-[9px] text-muted-foreground pt-1.5 border-t border-border flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full" style={{ backgroundColor: CATEGORY_COLORS[selectedTool.category]?.color }} />
            {selectedTool.category}
          </div>
        </div>
      )}
    </div>
  );
};

export default ToolDetailPanel;
