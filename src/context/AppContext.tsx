import { createContext, useContext, useState, ReactNode } from 'react';
import { Tool, Suggestion, SEED_TOOLS } from '@/data/seedData';

interface AppContextType {
  tools: Tool[];
  suggestions: Suggestion[];
  addSuggestion: (s: Omit<Suggestion, 'id' | 'submitted_at' | 'status'>) => void;
  updateSuggestion: (id: string, updates: Partial<Suggestion>) => void;
  acceptSuggestion: (id: string) => void;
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

  const acceptSuggestion = (id: string) => {
    const suggestion = suggestions.find(s => s.id === id);
    if (!suggestion) return;
    const newTool: Tool = {
      id: crypto.randomUUID(),
      name: suggestion.name,
      category: suggestion.category,
      description: suggestion.description,
      link: suggestion.link,
      tags: suggestion.tags,
      created_at: new Date().toISOString(),
    };
    setTools(prev => [...prev, newTool]);
    updateSuggestion(id, { status: 'accepted' });
  };

  return (
    <AppContext.Provider value={{ tools, suggestions, addSuggestion, updateSuggestion, acceptSuggestion }}>
      {children}
    </AppContext.Provider>
  );
};
