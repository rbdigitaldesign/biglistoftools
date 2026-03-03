import { useState } from 'react';
import { X, Compass, Clock, ChevronDown, ChevronUp } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { DOMAIN_COLORS } from '@/data/seedData';

const ScenarioPanel = () => {
  const { activeScenario, setActiveScenario, activeTimeSegment, setActiveTimeSegment } = useApp();
  const [expanded, setExpanded] = useState(true);

  const panel = activeScenario || activeTimeSegment;
  if (!panel) return null;

  const isScenario = !!activeScenario;
  const title = isScenario ? activeScenario!.name : activeTimeSegment!.label;
  const description = isScenario ? activeScenario!.description : activeTimeSegment!.description;
  const workflow = isScenario ? activeScenario!.workflow : null;
  const tools = isScenario ? activeScenario!.tools : activeTimeSegment!.tools;
  const domains = isScenario ? activeScenario!.domains : activeTimeSegment!.domains;
  const time = !isScenario ? activeTimeSegment!.time : null;

  return (
    <div className="bg-card/90 backdrop-blur-md border border-border rounded-lg shadow-md overflow-hidden animate-in slide-in-from-top-1 duration-150">
      {/* Header — collapsible */}
      <div className="flex items-center justify-between px-3 py-2 cursor-pointer hover:bg-muted/20 transition-colors" onClick={() => setExpanded(!expanded)}>
        <div className="flex items-center gap-2 min-w-0 flex-1">
          {isScenario ? <Compass className="h-3.5 w-3.5 text-primary flex-shrink-0" /> : <Clock className="h-3.5 w-3.5 text-primary flex-shrink-0" />}
          <span className="text-[11px] font-bold text-foreground truncate">{title}</span>
          {time && <span className="text-[10px] text-muted-foreground flex-shrink-0">{time}</span>}
        </div>
        <div className="flex items-center gap-1 flex-shrink-0 ml-2">
          {expanded ? <ChevronUp className="h-3 w-3 text-muted-foreground" /> : <ChevronDown className="h-3 w-3 text-muted-foreground" />}
          <button
            onClick={(e) => { e.stopPropagation(); isScenario ? setActiveScenario(null) : setActiveTimeSegment(null); }}
            className="w-5 h-5 rounded flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
          >
            <X className="h-3 w-3" />
          </button>
        </div>
      </div>

      {expanded && (
        <div className="border-t border-border px-3 pb-3 pt-2 space-y-3 max-h-[35vh] overflow-y-auto">
          <p className="text-[11px] text-muted-foreground leading-relaxed">{description}</p>

          <section>
            <h4 className="text-[9px] font-bold text-foreground uppercase tracking-wider mb-1.5">Domains</h4>
            <div className="flex flex-wrap gap-1">
              {domains.map(d => (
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

          {workflow && (
            <section>
              <h4 className="text-[9px] font-bold text-foreground uppercase tracking-wider mb-1.5">Workflow</h4>
              <div className="space-y-1">
                {workflow.map((step, i) => (
                  <div key={i} className="flex items-start gap-2 text-[10px] text-muted-foreground bg-muted/30 rounded-md px-2.5 py-1.5">
                    <span className="flex-shrink-0 w-4 h-4 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-[8px] font-bold mt-0.5">
                      {i + 1}
                    </span>
                    <span className="leading-relaxed">{step}</span>
                  </div>
                ))}
              </div>
            </section>
          )}

          <section>
            <h4 className="text-[9px] font-bold text-foreground uppercase tracking-wider mb-1.5">Tools</h4>
            <div className="flex flex-wrap gap-1">
              {tools.map(t => (
                <span key={t} className="px-2 py-0.5 rounded-md bg-primary/10 text-primary text-[9px] font-semibold">
                  {t}
                </span>
              ))}
            </div>
          </section>
        </div>
      )}
    </div>
  );
};

export default ScenarioPanel;
