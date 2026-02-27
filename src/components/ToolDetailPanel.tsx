import { X, ExternalLink } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { DOMAIN_COLORS, IMPACT_TAGS } from '@/data/seedData';
import { Button } from '@/components/ui/button';

const ToolDetailPanel = () => {
  const { selectedTool, setSelectedTool } = useApp();
  if (!selectedTool) return null;

  return (
    <div className="absolute top-4 right-4 z-40 w-80 bg-card/95 backdrop-blur-sm border border-border rounded-lg shadow-lg overflow-hidden">
      <div className="flex items-center justify-between px-4 py-3 border-b border-border">
        <h3 className="text-sm font-bold text-foreground">{selectedTool.name}</h3>
        <button onClick={() => setSelectedTool(null)} className="text-muted-foreground hover:text-foreground">
          <X className="h-4 w-4" />
        </button>
      </div>
      <div className="p-4 space-y-4 max-h-[70vh] overflow-y-auto">
        <p className="text-xs text-muted-foreground">{selectedTool.description}</p>

        {selectedTool.link && (
          <a
            href={selectedTool.link}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-xs text-primary hover:underline"
          >
            Visit website <ExternalLink className="h-3 w-3" />
          </a>
        )}

        {/* Where it helps */}
        {selectedTool.life_domains && selectedTool.life_domains.length > 0 && (
          <div>
            <h4 className="text-[11px] font-semibold text-foreground mb-1.5">Where it helps</h4>
            <div className="flex flex-wrap gap-1.5">
              {selectedTool.life_domains.map(d => (
                <span
                  key={d}
                  className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-medium"
                  style={{
                    backgroundColor: DOMAIN_COLORS[d]?.light || '#e2e8f0',
                    color: DOMAIN_COLORS[d]?.color || '#334155',
                  }}
                >
                  <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: DOMAIN_COLORS[d]?.color || '#94a3b8' }} />
                  {d}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* When you might use it */}
        {selectedTool.student_examples && selectedTool.student_examples.length > 0 && (
          <div>
            <h4 className="text-[11px] font-semibold text-foreground mb-1.5">When you might use it</h4>
            <ul className="space-y-1">
              {selectedTool.student_examples.map((ex, i) => (
                <li key={i} className="text-[11px] text-muted-foreground flex items-start gap-1.5">
                  <span className="text-primary mt-0.5">•</span>
                  {ex}
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* What it helps you achieve */}
        {selectedTool.impact_tags && selectedTool.impact_tags.length > 0 && (
          <div>
            <h4 className="text-[11px] font-semibold text-foreground mb-1.5">What it helps you achieve</h4>
            <div className="flex flex-wrap gap-1.5">
              {selectedTool.impact_tags.map(tag => (
                <span key={tag} className="px-2 py-0.5 rounded-full bg-secondary text-[10px] font-medium text-secondary-foreground">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Category */}
        <div className="text-[10px] text-muted-foreground pt-2 border-t border-border">
          Category: {selectedTool.category}
        </div>
      </div>
    </div>
  );
};

export default ToolDetailPanel;
