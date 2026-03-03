import { useState } from 'react';
import Header from '@/components/Header';
import ConceptMap from '@/components/ConceptMap';
import Legend from '@/components/Legend';
import SuggestToolDrawer from '@/components/SuggestToolDrawer';
import ToolDetailPanel from '@/components/ToolDetailPanel';
import ExplorationControls from '@/components/ExplorationControls';
import ScenarioPanel from '@/components/ScenarioPanel';
import { useApp } from '@/context/AppContext';

const Index = () => {
  const { tools } = useApp();
  const [searchQuery, setSearchQuery] = useState('');
  const [drawerOpen, setDrawerOpen] = useState(false);

  return (
    <div className="h-screen flex flex-col bg-background">
      <Header
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onSuggestClick={() => setDrawerOpen(true)}
      />
      <div className="flex-1 relative overflow-hidden cosmic-bg">
        <ConceptMap tools={tools} searchQuery={searchQuery} />

        {/* All controls stacked on the left */}
        <div className="absolute top-3 left-3 z-40 flex flex-col gap-2 w-[260px] max-h-[calc(100vh-80px)] overflow-y-auto pointer-events-none [&>*]:pointer-events-auto">
          <ExplorationControls />
          <ToolDetailPanel />
          <ScenarioPanel />
        </div>

        <Legend />
      </div>
      <SuggestToolDrawer open={drawerOpen} onOpenChange={setDrawerOpen} />
    </div>
  );
};

export default Index;
