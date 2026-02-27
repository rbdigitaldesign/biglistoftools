import { useApp } from '@/context/AppContext';
import { SCENARIOS, DAY_TIMELINE, IMPACT_TAGS } from '@/data/seedData';
import { X, Clock, Compass, Tag } from 'lucide-react';
import { Button } from '@/components/ui/button';

const ExplorationControls = () => {
  const {
    explorationMode, setExplorationMode,
    activeScenario, setActiveScenario,
    activeTimeSegment, setActiveTimeSegment,
    activeImpactTags, setActiveImpactTags,
  } = useApp();

  const toggleImpactTag = (tag: string) => {
    setActiveImpactTags(
      activeImpactTags.includes(tag) ? [] : [tag]
    );
  };

  return (
    <div className="absolute top-4 left-4 z-40 flex flex-col gap-2 max-w-[320px]">
      {/* Mode selector chips */}
      <div className="flex gap-1.5 flex-wrap">
        <button
          onClick={() => { setExplorationMode('browse'); setActiveScenario(null); setActiveTimeSegment(null); }}
          className={`flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-[11px] font-medium border transition-colors ${explorationMode === 'browse' ? 'bg-card border-border shadow-sm text-foreground' : 'bg-card/60 border-transparent text-muted-foreground hover:bg-card'}`}
        >
          Browse
        </button>
        <button
          onClick={() => { setExplorationMode('scenario'); setActiveTimeSegment(null); }}
          className={`flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-[11px] font-medium border transition-colors ${explorationMode === 'scenario' ? 'bg-card border-border shadow-sm text-foreground' : 'bg-card/60 border-transparent text-muted-foreground hover:bg-card'}`}
        >
          <Compass className="h-3 w-3" />
          Scenarios
        </button>
        <button
          onClick={() => { setExplorationMode('day-in-the-life'); setActiveScenario(null); }}
          className={`flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-[11px] font-medium border transition-colors ${explorationMode === 'day-in-the-life' ? 'bg-card border-border shadow-sm text-foreground' : 'bg-card/60 border-transparent text-muted-foreground hover:bg-card'}`}
        >
          <Clock className="h-3 w-3" />
          Day in the Life
        </button>
      </div>

      {/* Scenario selector */}
      {explorationMode === 'scenario' && (
        <div className="bg-card/95 backdrop-blur-sm border border-border rounded-lg shadow-lg p-3">
          <div className="text-[10px] text-muted-foreground font-medium uppercase tracking-wider mb-2">Student Scenarios</div>
          <div className="space-y-1">
            {SCENARIOS.map(s => (
              <button
                key={s.id}
                onClick={() => setActiveScenario(activeScenario?.id === s.id ? null : s)}
                className={`w-full text-left px-2.5 py-1.5 rounded text-[11px] transition-colors ${activeScenario?.id === s.id ? 'bg-primary text-primary-foreground font-medium' : 'text-foreground hover:bg-secondary'}`}
              >
                {s.name}
              </button>
            ))}
          </div>
          {activeScenario && (
            <button
              onClick={() => setActiveScenario(null)}
              className="mt-2 flex items-center gap-1 text-[10px] text-muted-foreground hover:text-foreground"
            >
              <X className="h-3 w-3" /> Clear scenario
            </button>
          )}
        </div>
      )}

      {/* Day in the life timeline */}
      {explorationMode === 'day-in-the-life' && (
        <div className="bg-card/95 backdrop-blur-sm border border-border rounded-lg shadow-lg p-3">
          <div className="text-[10px] text-muted-foreground font-medium uppercase tracking-wider mb-2">A Day in the Life</div>
          <div className="flex gap-1 overflow-x-auto pb-1">
            {DAY_TIMELINE.map(t => (
              <button
                key={t.id}
                onClick={() => setActiveTimeSegment(activeTimeSegment?.id === t.id ? null : t)}
                className={`flex-shrink-0 px-2.5 py-2 rounded text-center transition-colors ${activeTimeSegment?.id === t.id ? 'bg-primary text-primary-foreground' : 'bg-secondary text-foreground hover:bg-muted'}`}
              >
                <div className="text-[10px] font-medium">{t.label}</div>
                <div className="text-[9px] opacity-70">{t.time}</div>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Impact tag filters */}
      <div className={`backdrop-blur-sm border rounded-lg shadow-lg p-3 transition-all ${activeImpactTags.length > 0 ? 'bg-card border-primary/30 ring-2 ring-primary/20' : 'bg-card/95 border-border'}`}>
        <div className="flex items-center gap-1 mb-2">
          <Tag className={`h-3 w-3 ${activeImpactTags.length > 0 ? 'text-primary' : 'text-muted-foreground'}`} />
          <span className={`text-[10px] font-medium uppercase tracking-wider ${activeImpactTags.length > 0 ? 'text-primary' : 'text-muted-foreground'}`}><span className={`text-[10px] font-medium uppercase tracking-wider ${activeImpactTags.length > 0 ? 'text-primary' : 'text-muted-foreground'}`}>Impact Filters</span></span>
          {activeImpactTags.length > 0 && (
            <span className="ml-auto text-[9px] font-bold text-primary bg-primary/10 px-1.5 py-0.5 rounded-full">Active</span>
          )}
        </div>
        <div className="flex flex-wrap gap-1">
          {IMPACT_TAGS.map(tag => (
            <button
              key={tag}
              onClick={() => toggleImpactTag(tag)}
              className={`px-2.5 py-1 rounded-full text-[10px] font-medium transition-all ${activeImpactTags.includes(tag) ? 'bg-primary text-primary-foreground shadow-md ring-2 ring-primary/30 scale-105' : 'bg-secondary text-muted-foreground hover:text-foreground hover:bg-muted'}`}
            >
              {tag}
            </button>
          ))}
          {activeImpactTags.length > 0 && (
            <button onClick={() => setActiveImpactTags([])} className="text-[10px] text-destructive hover:text-destructive/80 font-medium ml-1">
              ✕ Clear
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default ExplorationControls;
