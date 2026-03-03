import { X, Compass, Clock, ArrowRight } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { DOMAIN_COLORS } from '@/data/seedData';

const ScenarioPanel = () => {
  const { activeScenario, setActiveScenario, activeTimeSegment, setActiveTimeSegment } = useApp();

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
    <div className="absolute bottom-4 right-4 z-40 w-[340px] bg-card/95 backdrop-blur-md border border-border rounded-xl shadow-2xl overflow-hidden animate-in slide-in-from-bottom-3 duration-300">
      {/* Header */}
      <div className="px-5 py-3.5 border-b border-border bg-muted/30 flex items-start justify-between gap-3">
        <div className="flex items-start gap-2.5 min-w-0">
          <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
            {isScenario ? <Compass className="h-4 w-4 text-primary" /> : <Clock className="h-4 w-4 text-primary" />}
          </div>
          <div className="min-w-0">
            <h3 className="text-sm font-bold text-foreground leading-tight">{title}</h3>
            {time && <span className="text-[10px] text-muted-foreground font-medium">{time}</span>}
            <p className="text-[11px] text-muted-foreground mt-0.5 leading-relaxed">{description}</p>
          </div>
        </div>
        <button
          onClick={() => isScenario ? setActiveScenario(null) : setActiveTimeSegment(null)}
          className="flex-shrink-0 w-7 h-7 rounded-lg bg-muted/60 hover:bg-muted flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      </div>

      <div className="p-5 space-y-4 max-h-[45vh] overflow-y-auto">
        {/* Relevant domains */}
        <section>
          <h4 className="text-[10px] font-bold text-foreground uppercase tracking-wider mb-2">Domains</h4>
          <div className="flex flex-wrap gap-1.5">
            {domains.map(d => (
              <span
                key={d}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[10px] font-semibold"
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

        {/* Suggested workflow */}
        {workflow && (
          <section>
            <h4 className="text-[10px] font-bold text-foreground uppercase tracking-wider mb-2">Workflow</h4>
            <div className="space-y-1">
              {workflow.map((step, i) => (
                <div key={i} className="flex items-start gap-2.5 text-[11px] text-muted-foreground bg-muted/30 rounded-lg px-3 py-2">
                  <span className="flex-shrink-0 w-5 h-5 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-[9px] font-bold mt-0.5">
                    {i + 1}
                  </span>
                  <span className="leading-relaxed">{step}</span>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Tools used */}
        <section>
          <h4 className="text-[10px] font-bold text-foreground uppercase tracking-wider mb-2">Tools</h4>
          <div className="flex flex-wrap gap-1.5">
            {tools.map(t => (
              <span key={t} className="px-2.5 py-1 rounded-lg bg-primary/10 text-primary text-[10px] font-semibold">
                {t}
              </span>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default ScenarioPanel;
