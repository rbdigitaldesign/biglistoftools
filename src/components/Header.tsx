import { Plus, Shield } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { useApp } from '@/context/AppContext';
import SearchBar from '@/components/SearchBar';

interface HeaderProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  onSuggestClick: () => void;
}

const Header = ({ searchQuery, onSearchChange, onSuggestClick }: HeaderProps) => {
  const { viewMode, setViewMode } = useApp();

  return (
    <header className="h-14 border-b border-border bg-card/80 backdrop-blur-sm flex items-center px-4 gap-3 z-50 relative">
      <h1 className="text-sm font-bold text-foreground whitespace-nowrap tracking-tight">
        The Big List of Tools
      </h1>

      {/* View toggle */}
      <div className="flex items-center bg-secondary rounded-md p-0.5 ml-2">
        <button
          onClick={() => setViewMode('domains')}
          className={`px-2.5 py-1 text-[11px] font-medium rounded transition-colors ${viewMode === 'domains' ? 'bg-card text-foreground shadow-sm' : 'text-muted-foreground hover:text-foreground'}`}
        >
          Life Domains
        </button>
        <button
          onClick={() => setViewMode('categories')}
          className={`px-2.5 py-1 text-[11px] font-medium rounded transition-colors ${viewMode === 'categories' ? 'bg-card text-foreground shadow-sm' : 'text-muted-foreground hover:text-foreground'}`}
        >
          Tool Categories
        </button>
      </div>

      <SearchBar onCommitSearch={onSearchChange} committedQuery={searchQuery} />

      <div className="flex items-center gap-2 ml-auto">
        <Button size="sm" onClick={onSuggestClick} className="h-8 text-xs">
          <Plus className="h-3.5 w-3.5 mr-1" />
          Suggest a Tool
        </Button>
        <Link to="/admin">
          <Button variant="ghost" size="sm" className="h-8 text-xs text-muted-foreground">
            <Shield className="h-3.5 w-3.5 mr-1" />
            Admin
          </Button>
        </Link>
      </div>
    </header>
  );
};

export default Header;
