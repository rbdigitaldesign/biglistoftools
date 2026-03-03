import { useState } from 'react';
import { useApp } from '@/context/AppContext';
import { SCENARIOS, DAY_TIMELINE, IMPACT_TAGS } from '@/data/seedData';
import { X, Clock, Compass, Zap, Eye, ChevronDown, ChevronUp } from 'lucide-react';

const ExplorationControls = () => {
  const {
    explorationMode, setExplorationMode,
    activeScenario, setActiveScenario,
    activeTimeSegment, setActiveTimeSegment,
    activeImpactTags, setActiveImpactTags,
  } = useApp();

  const [impactOpen, setImpactOpen] = useState(false);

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

  const hasActiveFilter = activeImpactTags.length > 0;

  return (
    <div className="absolute top-3 left-3 z-40 flex flex-col gap-2 w-[260px]">
      {/* Mode selector — compact pill tabs */}
      <div className="bg-card/90 backdrop-blur-md border border-border rounded-lg shadow-md p-1 flex gap-0.5">
        {[
          { mode: 'browse' as const, icon: <Eye className="h-3 w-3" />, label: 'Browse' },
          { mode: 'scenario' as const, icon: <Compass className="h-3 w-3" />, label: 'Scenarios' },
          { mode: 'day-in-the-life' as const, icon: <Clock className="h-3 w-3" />, label: 'Timeline' },
        ].map(({ mode, icon, label }) => (
          <button
            key={mode}
            onClick={() => {
              setExplorationMode(mode);
              if (mode !== 'scenario') setActiveScenario(null);
              if (mode !== 'day-in-the-life') setActiveTimeSegment(null);
            }}
            className={`flex-1 flex items-center justify-center gap-1 px-1.5 py-1.5 rounded-md text-[10px] font-semibold transition-all duration-200 ${
              explorationMode === mode
                ? 'bg-primary text-primary-foreground shadow-sm'
                : 'text-muted-foreground hover:text-foreground hover:bg-muted/50'
            }`}
          >
            {icon}
            {label}
          </button>
        ))}
      </div>

      {/* Scenario selector — compact */}
      {explorationMode === 'scenario' && (
        <div className="bg-card/90 backdrop-blur-md border border-border rounded-lg shadow-md overflow-hidden animate-in slide-in-from-top-1 duration-150 max-h-[40vh] overflow-y-auto">
          <div className="px-3 py-2 border-b border-border bg-muted/20">
            <span className="text-[10px] font-bold text-foreground uppercase tracking-wider">Student Scenarios</span>
          </div>
          <div className="p-1.5 space-y-px">
            {SCENARIOS.map(s => (
              <button
                key={s.id}
                onClick={() => setActiveScenario(activeScenario?.id === s.id ? null : s)}
                className={`w-full text-left px-2.5 py-2 rounded-md text-[11px] transition-all duration-150 ${
                  activeScenario?.id === s.id
                    ? 'bg-primary text-primary-foreground font-semibold'
                    : 'text-foreground hover:bg-muted/50'
                }`}
              >
                {s.name}
              </button>
            ))}
          </div>
          {activeScenario && (
            <div className="px-2.5 py-1.5 border-t border-border">
              <button
                onClick={() => setActiveScenario(null)}
                className="flex items-center gap-1 text-[10px] text-muted-foreground hover:text-foreground"
              >
                <X className="h-3 w-3" /> Clear
              </button>
            </div>
          )}
        </div>
      )}

      {/* Day in the life — compact grid */}
      {explorationMode === 'day-in-the-life' && (
        <div className="bg-card/90 backdrop-blur-md border border-border rounded-lg shadow-md overflow-hidden animate-in slide-in-from-top-1 duration-150">
          <div className="px-3 py-2 border-b border-border bg-muted/20">
            <span className="text-[10px] font-bold text-foreground uppercase tracking-wider">A Day in the Life</span>
          </div>
          <div className="p-1.5 grid grid-cols-3 gap-1">
            {DAY_TIMELINE.map(t => (
              <button
                key={t.id}
                onClick={() => setActiveTimeSegment(activeTimeSegment?.id === t.id ? null : t)}
                className={`px-1.5 py-2 rounded-md text-center transition-all duration-150 ${
                  activeTimeSegment?.id === t.id
                    ? 'bg-primary text-primary-foreground shadow-sm'
                    : 'bg-muted/30 text-foreground hover:bg-muted/60'
                }`}
              >
                <div className="text-[10px] font-semibold">{t.label}</div>
                <div className={`text-[8px] mt-0.5 ${activeTimeSegment?.id === t.id ? 'text-primary-foreground/70' : 'text-muted-foreground'}`}>{t.time}</div>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Impact filters — collapsible */}
      <div className={`bg-card/90 backdrop-blur-md border rounded-lg shadow-md overflow-hidden transition-all duration-200 ${
        hasActiveFilter ? 'border-primary/40 ring-1 ring-primary/15' : 'border-border'
      }`}>
        <button
          onClick={() => setImpactOpen(!impactOpen)}
          className="w-full px-3 py-2 flex items-center justify-between hover:bg-muted/20 transition-colors"
        >
          <div className="flex items-center gap-1.5">
            <Zap className={`h-3 w-3 ${hasActiveFilter ? 'text-primary' : 'text-muted-foreground'}`} />
            <span className={`text-[10px] font-bold uppercase tracking-wider ${hasActiveFilter ? 'text-primary' : 'text-foreground'}`}>
              Impact Filters
            </span>
            {hasActiveFilter && (
              <span className="text-[9px] font-bold text-primary bg-primary/10 px-1.5 py-0.5 rounded-full ml-1">
                {activeImpactTags[0]}
              </span>
            )}
          </div>
          {impactOpen ? <ChevronUp className="h-3 w-3 text-muted-foreground" /> : <ChevronDown className="h-3 w-3 text-muted-foreground" />}
        </button>
        {impactOpen && (
          <div className="px-2 pb-2 grid grid-cols-2 gap-1 border-t border-border pt-2">
            {IMPACT_TAGS.map(tag => (
              <button
                key={tag}
                onClick={() => toggleImpactTag(tag)}
                className={`flex items-center gap-1.5 px-2 py-1.5 rounded-md text-[10px] font-medium transition-all duration-150 text-left ${
                  activeImpactTags.includes(tag)
                    ? 'bg-primary text-primary-foreground shadow-sm'
                    : 'bg-muted/30 text-muted-foreground hover:text-foreground hover:bg-muted/60'
                }`}
              >
                <span className="text-xs flex-shrink-0">{IMPACT_ICONS[tag] || '•'}</span>
                {tag}
              </button>
            ))}
            {hasActiveFilter && (
              <button
                onClick={() => setActiveImpactTags([])}
                className="col-span-2 flex items-center justify-center gap-1 text-[10px] text-muted-foreground hover:text-foreground py-1"
              >
                <X className="h-3 w-3" /> Clear filter
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default ExplorationControls;
