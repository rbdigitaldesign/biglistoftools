import { useState, useRef, useEffect, useCallback, useMemo } from 'react';
import { Search, X } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { useApp } from '@/context/AppContext';

interface SearchBarProps {
  onCommitSearch: (query: string) => void;
  committedQuery: string;
}

const SearchBar = ({ onCommitSearch, committedQuery }: SearchBarProps) => {
  const { tools, setSelectedTool } = useApp();
  const [inputValue, setInputValue] = useState(committedQuery);
  const [isOpen, setIsOpen] = useState(false);
  const [highlightedIndex, setHighlightedIndex] = useState(-1);
  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Sync external committed query changes
  useEffect(() => {
    setInputValue(committedQuery);
  }, [committedQuery]);

  const suggestions = useMemo(() => {
    if (!inputValue.trim()) return [];
    const q = inputValue.toLowerCase();
    return tools
      .filter(t => t.name.toLowerCase().includes(q) || t.description.toLowerCase().includes(q))
      .slice(0, 8);
  }, [inputValue, tools]);

  const commitSearch = useCallback((query: string) => {
    setInputValue(query);
    onCommitSearch(query);
    setIsOpen(false);
    setHighlightedIndex(-1);
    inputRef.current?.blur();
  }, [onCommitSearch]);

  const clearSearch = useCallback(() => {
    setInputValue('');
    onCommitSearch('');
    setSelectedTool(null);
    setIsOpen(false);
    setHighlightedIndex(-1);
    inputRef.current?.focus();
  }, [onCommitSearch, setSelectedTool]);

  const handleKeyDown = useCallback((e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setHighlightedIndex(prev => Math.min(prev + 1, suggestions.length - 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setHighlightedIndex(prev => Math.max(prev - 1, -1));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (highlightedIndex >= 0 && suggestions[highlightedIndex]) {
        commitSearch(suggestions[highlightedIndex].name);
      } else {
        commitSearch(inputValue);
      }
    } else if (e.key === 'Escape') {
      setIsOpen(false);
      inputRef.current?.blur();
    }
  }, [highlightedIndex, suggestions, inputValue, commitSearch]);

  // Close dropdown on outside click
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const highlightMatch = (text: string, query: string) => {
    if (!query.trim()) return text;
    const idx = text.toLowerCase().indexOf(query.toLowerCase());
    if (idx === -1) return text;
    return (
      <>
        {text.slice(0, idx)}
        <span className="font-bold text-primary">{text.slice(idx, idx + query.length)}</span>
        {text.slice(idx + query.length)}
      </>
    );
  };

  return (
    <div ref={containerRef} className="relative flex-1 max-w-sm ml-4">
      <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none z-10" />
      <Input
        ref={inputRef}
        placeholder="Search tools..."
        value={inputValue}
        onChange={(e) => {
          setInputValue(e.target.value);
          setIsOpen(true);
          setHighlightedIndex(-1);
        }}
        onFocus={() => {
          if (inputValue.trim()) setIsOpen(true);
        }}
        onKeyDown={handleKeyDown}
        className="pl-9 pr-8 h-8 text-sm bg-secondary/50"
        aria-label="Search tools"
        aria-expanded={isOpen && suggestions.length > 0}
        role="combobox"
        autoComplete="off"
      />
      {inputValue && (
        <button
          onClick={clearSearch}
          className="absolute right-2 top-1/2 -translate-y-1/2 h-5 w-5 flex items-center justify-center rounded-full hover:bg-muted transition-colors text-muted-foreground hover:text-foreground"
          aria-label="Clear search"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      )}

      {/* Dropdown suggestions */}
      {isOpen && suggestions.length > 0 && (
        <div className="absolute top-full left-0 right-0 mt-1 bg-card border border-border rounded-lg shadow-lg z-[100] overflow-hidden max-h-[320px] overflow-y-auto">
          <div className="px-2.5 py-1.5 text-[10px] font-medium text-muted-foreground uppercase tracking-wider border-b border-border">
            {suggestions.length} result{suggestions.length !== 1 ? 's' : ''} — press Enter to highlight on map
          </div>
          {suggestions.map((tool, idx) => (
            <button
              key={tool.id}
              className={`w-full text-left px-3 py-2 flex flex-col gap-0.5 transition-colors ${
                idx === highlightedIndex ? 'bg-accent text-accent-foreground' : 'hover:bg-muted'
              }`}
              onMouseEnter={() => setHighlightedIndex(idx)}
              onClick={() => commitSearch(tool.name)}
            >
              <span className="text-sm font-medium">{highlightMatch(tool.name, inputValue)}</span>
              <span className="text-[11px] text-muted-foreground line-clamp-1">{tool.category}</span>
            </button>
          ))}
        </div>
      )}

      {isOpen && inputValue.trim() && suggestions.length === 0 && (
        <div className="absolute top-full left-0 right-0 mt-1 bg-card border border-border rounded-lg shadow-lg z-[100] px-3 py-3 text-sm text-muted-foreground">
          No tools found for "{inputValue}"
        </div>
      )}
    </div>
  );
};

export default SearchBar;
