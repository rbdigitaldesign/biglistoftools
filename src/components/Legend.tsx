import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { CATEGORY_COLORS, DOMAIN_COLORS } from '@/data/seedData';
import { useApp } from '@/context/AppContext';

const Legend = () => {
  const [open, setOpen] = useState(false);
  const { viewMode } = useApp();
  const colorMap = viewMode === 'domains' ? DOMAIN_COLORS : CATEGORY_COLORS;
  const entries = Object.entries(colorMap);

  return (
    <div className="absolute bottom-4 left-4 z-40">
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-1.5 px-3 py-1.5 bg-card/90 backdrop-blur-sm border border-border rounded-lg shadow-sm text-xs font-medium text-foreground hover:bg-card transition-colors"
      >
        Legend
        {open ? <ChevronDown className="h-3 w-3" /> : <ChevronUp className="h-3 w-3" />}
      </button>
      {open && (
        <div className="mt-2 p-3 bg-card/95 backdrop-blur-sm border border-border rounded-lg shadow-lg max-h-[60vh] overflow-y-auto">
          <div className="text-[10px] text-muted-foreground font-medium mb-2 uppercase tracking-wider">
            {viewMode === 'domains' ? 'Life Domains' : 'Tool Categories'}
          </div>
          <div className="grid gap-1.5">
            {entries.map(([name, { color }]) => (
              <div key={name} className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full flex-shrink-0" style={{ backgroundColor: color }} />
                <span className="text-[11px] text-foreground/80 leading-tight">{name}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default Legend;
