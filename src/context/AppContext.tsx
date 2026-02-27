import { createContext, useContext, useState, ReactNode } from 'react';
import { Tool, Suggestion, SEED_TOOLS, Scenario, TimeSegment } from '@/data/seedData';

export type ViewMode = 'domains' | 'categories';
export type ExplorationMode = 'browse' | 'scenario' | 'day-in-the-life';

interface AppContextType {
  tools: Tool[];
  suggestions: Suggestion[];
  viewMode: ViewMode;
  setViewMode: (m: ViewMode) => void;
  explorationMode: ExplorationMode;
  setExplorationMode: (m: ExplorationMode) => void;
  activeScenario: Scenario | null;
  setActiveScenario: (s: Scenario | null) => void;
  activeTimeSegment: TimeSegment | null;
  setActiveTimeSegment: (t: TimeSegment | null) => void;
  selectedTool: Tool | null;
  setSelectedTool: (t: Tool | null) => void;
  activeImpactTags: string[];
  setActiveImpactTags: (tags: string[]) => void;
  addSuggestion: (s: Omit<Suggestion, 'id' | 'submitted_at' | 'status'>) => void;
  updateSuggestion: (id: string, updates: Partial<Suggestion>) => void;
  acceptSuggestion: (id: string, domainOverrides?: string[]) => void;
}

const AppContext = createContext<AppContextType | null>(null);

export const useApp = () => {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
};

export const AppProvider = ({ children }: { children: ReactNode }) => {
  const [tools, setTools] = useState<Tool[]>(SEED_TOOLS);
  const [suggestions, setSuggestions] = useState<Suggestion[]>([]);
  const [viewMode, setViewMode] = useState<ViewMode>('domains');
  const [explorationMode, setExplorationMode] = useState<ExplorationMode>('browse');
  const [activeScenario, setActiveScenario] = useState<Scenario | null>(null);
  const [activeTimeSegment, setActiveTimeSegment] = useState<TimeSegment | null>(null);
  const [selectedTool, setSelectedTool] = useState<Tool | null>(null);
  const [activeImpactTags, setActiveImpactTags] = useState<string[]>([]);

  const addSuggestion = (s: Omit<Suggestion, 'id' | 'submitted_at' | 'status'>) => {
    const newSuggestion: Suggestion = {
      ...s,
      id: crypto.randomUUID(),
      submitted_at: new Date().toISOString(),
      status: 'pending',
    };
    setSuggestions(prev => [newSuggestion, ...prev]);
  };

  const updateSuggestion = (id: string, updates: Partial<Suggestion>) => {
    setSuggestions(prev =>
      prev.map(s => s.id === id ? { ...s, ...updates, reviewed_at: new Date().toISOString() } : s)
    );
  };

  const acceptSuggestion = (id: string, domainOverrides?: string[]) => {
    const suggestion = suggestions.find(s => s.id === id);
    if (!suggestion) return;
    const newTool: Tool = {
      id: crypto.randomUUID(),
      name: suggestion.name,
      category: suggestion.category,
      description: suggestion.description,
      link: suggestion.link,
      tags: suggestion.tags,
      life_domains: domainOverrides && domainOverrides.length > 0 ? domainOverrides : (suggestion.life_domains && suggestion.life_domains.length > 0 ? suggestion.life_domains : ['Learning and study']),
      impact_tags: suggestion.impact_tags,
      created_at: new Date().toISOString(),
    };
    setTools(prev => [...prev, newTool]);
    updateSuggestion(id, { status: 'accepted' });
  };

  return (
    <AppContext.Provider value={{
      tools, suggestions, viewMode, setViewMode,
      explorationMode, setExplorationMode,
      activeScenario, setActiveScenario,
      activeTimeSegment, setActiveTimeSegment,
      selectedTool, setSelectedTool,
      activeImpactTags, setActiveImpactTags,
      addSuggestion, updateSuggestion, acceptSuggestion,
    }}>
      {children}
    </AppContext.Provider>
  );
};
