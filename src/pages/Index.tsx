import { useState } from 'react';
import Header from '@/components/Header';
import ConceptMap from '@/components/ConceptMap';
import Legend from '@/components/Legend';
import SuggestToolDrawer from '@/components/SuggestToolDrawer';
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
      <div className="flex-1 relative overflow-hidden">
        <ConceptMap tools={tools} searchQuery={searchQuery} />
        <Legend />
      </div>
      <SuggestToolDrawer open={drawerOpen} onOpenChange={setDrawerOpen} />
    </div>
  );
};

export default Index;
