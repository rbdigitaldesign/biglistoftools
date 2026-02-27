import { X, ExternalLink } from 'lucide-react';
import { useApp } from '@/context/AppContext';

const ScenarioPanel = () => {
  const { activeScenario, setActiveScenario, activeTimeSegment } = useApp();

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
    <div className="absolute bottom-4 right-4 z-40 w-80 bg-card/95 backdrop-blur-sm border border-border rounded-lg shadow-lg overflow-hidden">
      <div className="flex items-center justify-between px-4 py-3 border-b border-border">
        <div>
          <h3 className="text-sm font-bold text-foreground">{title}</h3>
          {time && <span className="text-[10px] text-muted-foreground">{time}</span>}
        </div>
        <button
          onClick={() => isScenario ? setActiveScenario(null) : null}
          className="text-muted-foreground hover:text-foreground"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
      <div className="p-4 space-y-3 max-h-[50vh] overflow-y-auto">
        <p className="text-xs text-muted-foreground">{description}</p>

        {/* Relevant domains */}
        <div>
          <h4 className="text-[10px] font-semibold text-foreground uppercase tracking-wider mb-1">Domains</h4>
          <div className="flex flex-wrap gap-1">
            {domains.map(d => (
              <span key={d} className="px-2 py-0.5 rounded-full bg-secondary text-[10px] text-secondary-foreground">{d}</span>
            ))}
          </div>
        </div>

        {/* Suggested workflow */}
        {workflow && (
          <div>
            <h4 className="text-[10px] font-semibold text-foreground uppercase tracking-wider mb-1">Suggested Workflow</h4>
            <ol className="space-y-1.5">
              {workflow.map((step, i) => (
                <li key={i} className="flex items-start gap-2 text-[11px] text-muted-foreground">
                  <span className="flex-shrink-0 w-4 h-4 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-[9px] font-bold mt-0.5">
                    {i + 1}
                  </span>
                  {step}
                </li>
              ))}
            </ol>
          </div>
        )}

        {/* Tools used */}
        <div>
          <h4 className="text-[10px] font-semibold text-foreground uppercase tracking-wider mb-1">Tools</h4>
          <div className="flex flex-wrap gap-1">
            {tools.map(t => (
              <span key={t} className="px-2 py-0.5 rounded-full bg-muted text-[10px] text-foreground">{t}</span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ScenarioPanel;
