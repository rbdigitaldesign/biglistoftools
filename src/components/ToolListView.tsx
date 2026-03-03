import { useMemo } from 'react';
import { ExternalLink } from 'lucide-react';
import { Tool, CATEGORY_COLORS } from '@/data/seedData';

interface Props {
  tools: Tool[];
}

const ToolListView = ({ tools }: Props) => {
  const grouped = useMemo(() => {
    const map: Record<string, Tool[]> = {};
    tools.forEach(t => {
      if (!map[t.category]) map[t.category] = [];
      map[t.category].push(t);
    });
    // Sort categories and tools alphabetically
    const entries = Object.entries(map).sort(([a], [b]) => a.localeCompare(b));
    entries.forEach(([, list]) => list.sort((a, b) => a.name.localeCompare(b.name)));
    return entries;
  }, [tools]);

  const totalTools = tools.length;

  return (
    <div className="h-full overflow-y-auto">
      <div className="max-w-3xl mx-auto px-6 py-10">
        {/* Header */}
        <div className="mb-10 animate-fade-in">
          <h2 className="text-2xl font-bold text-foreground tracking-tight">The Big List</h2>
          <p className="text-sm text-muted-foreground mt-1">
            {totalTools} AI tools across {grouped.length} categories
          </p>
        </div>

        {/* Categories */}
        <div className="space-y-8">
          {grouped.map(([category, categoryTools], gi) => {
            const catColor = CATEGORY_COLORS[category];
            return (
              <div
                key={category}
                className="animate-fade-in"
                style={{ animationDelay: `${gi * 60}ms`, animationFillMode: 'both' }}
              >
                {/* Category header */}
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-3 h-3 rounded-full flex-shrink-0" style={{ backgroundColor: catColor?.color || '#94a3b8' }} />
                  <h3 className="text-sm font-bold text-foreground uppercase tracking-wider">{category}</h3>
                  <span className="text-[10px] text-muted-foreground font-medium bg-muted px-2 py-0.5 rounded-full">
                    {categoryTools.length}
                  </span>
                  <div className="flex-1 h-px bg-border ml-2" />
                </div>

                {/* Tool list */}
                <div className="grid gap-1 pl-6">
                  {categoryTools.map((tool, ti) => (
                    <div
                      key={tool.id}
                      className="group flex items-center justify-between px-3 py-2.5 rounded-lg hover:bg-card/80 transition-all duration-200 animate-fade-in"
                      style={{ animationDelay: `${gi * 60 + ti * 30 + 100}ms`, animationFillMode: 'both' }}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div
                          className="w-2 h-2 rounded-full flex-shrink-0 opacity-40 group-hover:opacity-100 transition-opacity"
                          style={{ backgroundColor: catColor?.color || '#94a3b8' }}
                        />
                        <span className="text-sm font-medium text-foreground">{tool.name}</span>
                        <span className="text-[11px] text-muted-foreground truncate hidden sm:inline">
                          {tool.description}
                        </span>
                      </div>
                      {tool.link && (
                        <a
                          href={tool.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex-shrink-0 flex items-center gap-1 text-[11px] text-primary opacity-0 group-hover:opacity-100 transition-opacity font-medium ml-3"
                        >
                          Visit <ExternalLink className="h-3 w-3" />
                        </a>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Footer */}
        <div className="mt-12 pt-6 border-t border-border text-center animate-fade-in" style={{ animationDelay: `${grouped.length * 60 + 200}ms`, animationFillMode: 'both' }}>
          <p className="text-[11px] text-muted-foreground">
            {totalTools} tools · Switch back to the interactive map to explore by domain or category
          </p>
        </div>
      </div>
    </div>
  );
};

export default ToolListView;
