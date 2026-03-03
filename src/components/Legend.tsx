import { useState } from 'react';
import { ChevronDown, ChevronUp, Palette } from 'lucide-react';
import { CATEGORY_COLORS, DOMAIN_COLORS } from '@/data/seedData';
import { useApp } from '@/context/AppContext';

const Legend = () => {
  const [open, setOpen] = useState(false);
  const { viewMode } = useApp();
  const colorMap = viewMode === 'domains' ? DOMAIN_COLORS : CATEGORY_COLORS;
  const entries = Object.entries(colorMap);

  return (
    <div className="absolute bottom-4 right-28 z-40">
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-1.5 px-2.5 py-1.5 bg-card/90 backdrop-blur-sm border border-border rounded-lg shadow-sm text-[11px] font-medium text-muted-foreground hover:text-foreground hover:bg-card transition-colors"
      >
        <Palette className="h-3 w-3" />
        Legend
        {open ? <ChevronDown className="h-3 w-3" /> : <ChevronUp className="h-3 w-3" />}
      </button>
      {open && (
        <div className="absolute bottom-full right-0 mb-2 p-2.5 bg-card/95 backdrop-blur-md border border-border rounded-lg shadow-lg min-w-[180px] max-h-[50vh] overflow-y-auto">
          <div className="text-[9px] text-muted-foreground font-bold mb-1.5 uppercase tracking-wider">
            {viewMode === 'domains' ? 'Life Domains' : 'Tool Categories'}
          </div>
          <div className="grid gap-1">
            {entries.map(([name, { color }]) => (
              <div key={name} className="flex items-center gap-2">
                <div className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ backgroundColor: color }} />
                <span className="text-[10px] text-foreground/80 leading-tight">{name}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default Legend;
