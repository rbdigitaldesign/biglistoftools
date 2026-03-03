import { X, ExternalLink, ArrowUpRight, Layers, Lightbulb, Target } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { DOMAIN_COLORS, CATEGORY_COLORS } from '@/data/seedData';

const ToolDetailPanel = () => {
  const { selectedTool, setSelectedTool, viewMode } = useApp();
  if (!selectedTool) return null;

  const catColor = viewMode === 'domains'
    ? DOMAIN_COLORS[selectedTool.life_domains?.[0] || '']
    : CATEGORY_COLORS[selectedTool.category];

  const accentColor = catColor?.color || 'hsl(var(--primary))';

  return (
    <div className="absolute top-4 right-4 z-40 w-[340px] bg-card/95 backdrop-blur-md border border-border rounded-xl shadow-2xl overflow-hidden animate-in slide-in-from-right-3 duration-300">
      {/* Header with accent bar */}
      <div className="relative">
        <div className="absolute top-0 left-0 right-0 h-1" style={{ backgroundColor: accentColor }} />
        <div className="flex items-start justify-between px-5 pt-5 pb-3">
          <div className="flex-1 min-w-0 pr-3">
            <h3 className="text-base font-bold text-foreground leading-tight">{selectedTool.name}</h3>
            <p className="text-[11px] text-muted-foreground mt-1 leading-relaxed">{selectedTool.description}</p>
          </div>
          <button
            onClick={() => setSelectedTool(null)}
            className="flex-shrink-0 w-7 h-7 rounded-lg bg-muted/60 hover:bg-muted flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>

        {selectedTool.link && (
          <div className="px-5 pb-3">
            <a
              href={selectedTool.link}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[11px] font-semibold transition-colors"
              style={{ backgroundColor: accentColor + '18', color: accentColor }}
            >
              <ArrowUpRight className="h-3 w-3" />
              Visit website
            </a>
          </div>
        )}
      </div>

      <div className="border-t border-border" />

      <div className="p-5 space-y-5 max-h-[55vh] overflow-y-auto">
        {/* Where it helps */}
        {selectedTool.life_domains && selectedTool.life_domains.length > 0 && (
          <section>
            <div className="flex items-center gap-1.5 mb-2.5">
              <Layers className="h-3.5 w-3.5 text-muted-foreground" />
              <h4 className="text-[11px] font-bold text-foreground uppercase tracking-wider">Where it helps</h4>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {selectedTool.life_domains.map(d => (
                <span
                  key={d}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[10px] font-semibold"
                  style={{
                    backgroundColor: DOMAIN_COLORS[d]?.light || 'hsl(var(--muted))',
                    color: DOMAIN_COLORS[d]?.color || 'hsl(var(--foreground))',
                  }}
                >
                  <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: DOMAIN_COLORS[d]?.color || 'hsl(var(--muted-foreground))' }} />
                  {d}
                </span>
              ))}
            </div>
          </section>
        )}

        {/* When you might use it */}
        {selectedTool.student_examples && selectedTool.student_examples.length > 0 && (
          <section>
            <div className="flex items-center gap-1.5 mb-2.5">
              <Lightbulb className="h-3.5 w-3.5 text-muted-foreground" />
              <h4 className="text-[11px] font-bold text-foreground uppercase tracking-wider">When you might use it</h4>
            </div>
            <div className="space-y-1.5">
              {selectedTool.student_examples.map((ex, i) => (
                <div key={i} className="flex items-start gap-2.5 text-[11px] text-muted-foreground bg-muted/30 rounded-lg px-3 py-2">
                  <span className="text-primary font-bold mt-px text-[10px]">{i + 1}</span>
                  <span className="leading-relaxed">{ex}</span>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* What it helps you achieve */}
        {selectedTool.impact_tags && selectedTool.impact_tags.length > 0 && (
          <section>
            <div className="flex items-center gap-1.5 mb-2.5">
              <Target className="h-3.5 w-3.5 text-muted-foreground" />
              <h4 className="text-[11px] font-bold text-foreground uppercase tracking-wider">Impact</h4>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {selectedTool.impact_tags.map(tag => (
                <span key={tag} className="px-2.5 py-1 rounded-lg bg-primary/10 text-primary text-[10px] font-semibold">
                  {tag}
                </span>
              ))}
            </div>
          </section>
        )}
      </div>

      {/* Footer */}
      <div className="px-5 py-2.5 border-t border-border bg-muted/20">
        <div className="flex items-center gap-2 text-[10px] text-muted-foreground">
          <span className="w-2 h-2 rounded-full" style={{ backgroundColor: CATEGORY_COLORS[selectedTool.category]?.color || 'hsl(var(--muted-foreground))' }} />
          {selectedTool.category}
        </div>
      </div>
    </div>
  );
};

export default ToolDetailPanel;
