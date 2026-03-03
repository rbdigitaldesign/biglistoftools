import { useApp } from '@/context/AppContext';
import { SCENARIOS, DAY_TIMELINE, IMPACT_TAGS } from '@/data/seedData';
import { X, Clock, Compass, Sparkles, Zap, Eye } from 'lucide-react';

const ExplorationControls = () => {
  const {
    explorationMode, setExplorationMode,
    activeScenario, setActiveScenario,
    activeTimeSegment, setActiveTimeSegment,
    activeImpactTags, setActiveImpactTags,
  } = useApp();

  const toggleImpactTag = (tag: string) => {
    setActiveImpactTags(activeImpactTags.includes(tag) ? [] : [tag]);
  };

  const IMPACT_ICONS: Record<string, string> = {
    'Saves time': '⏱',
    'Improves quality': '✦',
    'Reduces stress': '☁',
    'Supports creativity': '✧',
    'Improves understanding': '💡',
    'Automates routine work': '⚙',
  };

  return (
    <div className="absolute top-4 left-4 z-40 flex flex-col gap-3 w-[300px]">
      {/* Mode selector — pill-style tabs */}
      <div className="bg-card/95 backdrop-blur-md border border-border rounded-xl shadow-lg p-1.5 flex gap-1">
        {[
          { mode: 'browse' as const, icon: <Eye className="h-3.5 w-3.5" />, label: 'Browse' },
          { mode: 'scenario' as const, icon: <Compass className="h-3.5 w-3.5" />, label: 'Scenarios' },
          { mode: 'day-in-the-life' as const, icon: <Clock className="h-3.5 w-3.5" />, label: 'Day in the Life' },
        ].map(({ mode, icon, label }) => (
          <button
            key={mode}
            onClick={() => {
              setExplorationMode(mode);
              if (mode !== 'scenario') setActiveScenario(null);
              if (mode !== 'day-in-the-life') setActiveTimeSegment(null);
            }}
            className={`flex-1 flex items-center justify-center gap-1.5 px-2 py-2 rounded-lg text-[11px] font-semibold transition-all duration-200 ${
              explorationMode === mode
                ? 'bg-primary text-primary-foreground shadow-md'
                : 'text-muted-foreground hover:text-foreground hover:bg-muted/50'
            }`}
          >
            {icon}
            <span className="hidden sm:inline">{label}</span>
          </button>
        ))}
      </div>

      {/* Scenario selector */}
      {explorationMode === 'scenario' && (
        <div className="bg-card/95 backdrop-blur-md border border-border rounded-xl shadow-lg overflow-hidden animate-in slide-in-from-top-2 duration-200">
          <div className="px-4 py-2.5 border-b border-border bg-muted/30">
            <div className="flex items-center gap-2">
              <Compass className="h-3.5 w-3.5 text-primary" />
              <span className="text-[11px] font-bold text-foreground uppercase tracking-wider">Student Scenarios</span>
            </div>
            <p className="text-[10px] text-muted-foreground mt-0.5">Choose a scenario to spotlight relevant tools</p>
          </div>
          <div className="p-2 space-y-0.5">
            {SCENARIOS.map(s => (
              <button
                key={s.id}
                onClick={() => setActiveScenario(activeScenario?.id === s.id ? null : s)}
                className={`w-full text-left px-3 py-2.5 rounded-lg text-[11px] transition-all duration-150 flex items-center gap-2.5 ${
                  activeScenario?.id === s.id
                    ? 'bg-primary text-primary-foreground font-semibold shadow-sm'
                    : 'text-foreground hover:bg-muted/60'
                }`}
              >
                <span className={`w-2 h-2 rounded-full flex-shrink-0 transition-colors ${
                  activeScenario?.id === s.id ? 'bg-primary-foreground' : 'bg-border'
                }`} />
                <div>
                  <div className="font-medium">{s.name}</div>
                  <div className={`text-[10px] mt-0.5 ${activeScenario?.id === s.id ? 'text-primary-foreground/70' : 'text-muted-foreground'}`}>
                    {s.description}
                  </div>
                </div>
              </button>
            ))}
          </div>
          {activeScenario && (
            <div className="px-3 py-2 border-t border-border">
              <button
                onClick={() => setActiveScenario(null)}
                className="flex items-center gap-1.5 text-[10px] text-muted-foreground hover:text-foreground transition-colors"
              >
                <X className="h-3 w-3" /> Clear scenario
              </button>
            </div>
          )}
        </div>
      )}

      {/* Day in the life timeline */}
      {explorationMode === 'day-in-the-life' && (
        <div className="bg-card/95 backdrop-blur-md border border-border rounded-xl shadow-lg overflow-hidden animate-in slide-in-from-top-2 duration-200">
          <div className="px-4 py-2.5 border-b border-border bg-muted/30">
            <div className="flex items-center gap-2">
              <Clock className="h-3.5 w-3.5 text-primary" />
              <span className="text-[11px] font-bold text-foreground uppercase tracking-wider">A Day in the Life</span>
            </div>
            <p className="text-[10px] text-muted-foreground mt-0.5">Tap a time slot to see which tools fit</p>
          </div>
          <div className="p-2">
            <div className="grid grid-cols-3 gap-1.5">
              {DAY_TIMELINE.map(t => (
                <button
                  key={t.id}
                  onClick={() => setActiveTimeSegment(activeTimeSegment?.id === t.id ? null : t)}
                  className={`px-2 py-2.5 rounded-lg text-center transition-all duration-150 ${
                    activeTimeSegment?.id === t.id
                      ? 'bg-primary text-primary-foreground shadow-md scale-[1.02]'
                      : 'bg-muted/40 text-foreground hover:bg-muted/70'
                  }`}
                >
                  <div className="text-[11px] font-semibold">{t.label}</div>
                  <div className={`text-[9px] mt-0.5 ${activeTimeSegment?.id === t.id ? 'text-primary-foreground/70' : 'text-muted-foreground'}`}>{t.time}</div>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Impact tag filters */}
      <div className={`backdrop-blur-md border rounded-xl shadow-lg overflow-hidden transition-all duration-200 ${
        activeImpactTags.length > 0 ? 'bg-card border-primary/40 ring-1 ring-primary/20' : 'bg-card/95 border-border'
      }`}>
        <div className="px-4 py-2.5 border-b border-border bg-muted/30 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Zap className={`h-3.5 w-3.5 transition-colors ${activeImpactTags.length > 0 ? 'text-primary' : 'text-muted-foreground'}`} />
            <span className={`text-[11px] font-bold uppercase tracking-wider transition-colors ${activeImpactTags.length > 0 ? 'text-primary' : 'text-foreground'}`}>
              Impact Filters
            </span>
          </div>
          {activeImpactTags.length > 0 && (
            <button
              onClick={() => setActiveImpactTags([])}
              className="flex items-center gap-1 text-[10px] text-muted-foreground hover:text-foreground transition-colors"
            >
              <X className="h-3 w-3" /> Clear
            </button>
          )}
        </div>
        <div className="p-2.5 grid grid-cols-2 gap-1.5">
          {IMPACT_TAGS.map(tag => (
            <button
              key={tag}
              onClick={() => toggleImpactTag(tag)}
              className={`flex items-center gap-2 px-3 py-2 rounded-lg text-[10px] font-medium transition-all duration-150 text-left ${
                activeImpactTags.includes(tag)
                  ? 'bg-primary text-primary-foreground shadow-md scale-[1.02]'
                  : 'bg-muted/40 text-muted-foreground hover:text-foreground hover:bg-muted/70'
              }`}
            >
              <span className="text-sm flex-shrink-0">{IMPACT_ICONS[tag] || '•'}</span>
              {tag}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ExplorationControls;
