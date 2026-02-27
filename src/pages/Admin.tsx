import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '@/context/AppContext';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Checkbox } from '@/components/ui/checkbox';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { ArrowLeft, Check, X, MessageSquare } from 'lucide-react';
import { LIFE_DOMAINS } from '@/data/seedData';

type StatusFilter = 'all' | 'pending' | 'accepted' | 'rejected' | 'needs_changes';

const statusStyles: Record<string, string> = {
  pending: 'bg-amber-100 text-amber-800',
  accepted: 'bg-emerald-100 text-emerald-800',
  rejected: 'bg-red-100 text-red-800',
  needs_changes: 'bg-orange-100 text-orange-800',
};

const Admin = () => {
  const { suggestions, acceptSuggestion, updateSuggestion } = useApp();
  const [filter, setFilter] = useState<StatusFilter>('all');
  const [notesMap, setNotesMap] = useState<Record<string, string>>({});
  const [showNotesFor, setShowNotesFor] = useState<string | null>(null);
  const [domainOverrides, setDomainOverrides] = useState<Record<string, string[]>>({});
  const [showDomainPicker, setShowDomainPicker] = useState<string | null>(null);

  const filtered = filter === 'all' ? suggestions : suggestions.filter(s => s.status === filter);
  const filters: StatusFilter[] = ['all', 'pending', 'accepted', 'rejected', 'needs_changes'];

  const handleAccept = (id: string) => {
    const suggestion = suggestions.find(s => s.id === id);
    const overrides = domainOverrides[id];
    const hasDomains = (overrides && overrides.length > 0) || (suggestion?.life_domains && suggestion.life_domains.length > 0);
    
    if (!hasDomains) {
      // Force domain picker
      setShowDomainPicker(id);
      return;
    }
    acceptSuggestion(id, overrides);
    setShowDomainPicker(null);
  };

  const toggleDomain = (id: string, domain: string) => {
    setDomainOverrides(prev => {
      const current = prev[id] || [];
      return {
        ...prev,
        [id]: current.includes(domain) ? current.filter(d => d !== domain) : [...current, domain],
      };
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="h-14 border-b border-border bg-card flex items-center px-4 gap-3">
        <Link to="/">
          <Button variant="ghost" size="sm" className="h-8 text-xs">
            <ArrowLeft className="h-3.5 w-3.5 mr-1" /> Back to Map
          </Button>
        </Link>
        <h1 className="text-sm font-bold text-foreground">Admin – Suggestions Review</h1>
        <div className="ml-auto px-3 py-1 bg-secondary rounded text-[11px] text-muted-foreground">
          ⚠️ Prototype – enable Lovable Cloud for auth & persistence
        </div>
      </header>

      <div className="p-6 max-w-7xl mx-auto">
        <div className="flex gap-2 mb-6 flex-wrap">
          {filters.map(f => (
            <Button
              key={f}
              variant={filter === f ? 'default' : 'outline'}
              size="sm"
              onClick={() => setFilter(f)}
              className="text-xs capitalize"
            >
              {f.replace('_', ' ')}
              <span className="ml-1.5 opacity-60">
                ({suggestions.filter(s => f === 'all' || s.status === f).length})
              </span>
            </Button>
          ))}
        </div>

        {filtered.length === 0 ? (
          <div className="text-center py-16 text-muted-foreground">
            <p className="text-sm">No suggestions {filter !== 'all' ? `with status "${filter.replace('_', ' ')}"` : 'yet'}.</p>
            <p className="text-xs mt-1">Submit suggestions from the map to see them here.</p>
          </div>
        ) : (
          <div className="border border-border rounded-lg overflow-hidden">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="text-xs">Tool</TableHead>
                  <TableHead className="text-xs">Category</TableHead>
                  <TableHead className="text-xs">Description</TableHead>
                  <TableHead className="text-xs">Domains</TableHead>
                  <TableHead className="text-xs">Tags</TableHead>
                  <TableHead className="text-xs">Email</TableHead>
                  <TableHead className="text-xs">Submitted</TableHead>
                  <TableHead className="text-xs">Status</TableHead>
                  <TableHead className="text-xs">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filtered.map(s => (
                  <TableRow key={s.id}>
                    <TableCell className="font-medium text-sm">{s.name}</TableCell>
                    <TableCell className="text-xs">{s.category}</TableCell>
                    <TableCell className="text-xs max-w-[200px] truncate">{s.description}</TableCell>
                    <TableCell className="text-xs max-w-[150px]">
                      {s.life_domains?.join(', ') || '—'}
                    </TableCell>
                    <TableCell className="text-xs">{s.tags?.join(', ') || '—'}</TableCell>
                    <TableCell className="text-xs">{s.submitter_email || '—'}</TableCell>
                    <TableCell className="text-xs">{new Date(s.submitted_at).toLocaleDateString()}</TableCell>
                    <TableCell>
                      <span className={`inline-flex px-2 py-0.5 rounded-full text-[10px] font-medium ${statusStyles[s.status]}`}>
                        {s.status.replace('_', ' ')}
                      </span>
                    </TableCell>
                    <TableCell>
                      {(s.status === 'pending' || s.status === 'needs_changes') ? (
                        <div className="flex gap-1 relative">
                          <Button
                            size="sm" variant="ghost"
                            className="h-7 w-7 p-0"
                            style={{ color: '#10b981' }}
                            onClick={() => handleAccept(s.id)}
                            title="Accept"
                          >
                            <Check className="h-3.5 w-3.5" />
                          </Button>
                          <Button
                            size="sm" variant="ghost"
                            className="h-7 w-7 p-0"
                            style={{ color: '#ef4444' }}
                            onClick={() => updateSuggestion(s.id, { status: 'rejected' })}
                            title="Reject"
                          >
                            <X className="h-3.5 w-3.5" />
                          </Button>
                          <Button
                            size="sm" variant="ghost"
                            className="h-7 w-7 p-0"
                            style={{ color: '#f97316' }}
                            onClick={() => setShowNotesFor(showNotesFor === s.id ? null : s.id)}
                            title="Needs Changes"
                          >
                            <MessageSquare className="h-3.5 w-3.5" />
                          </Button>

                          {/* Domain picker popup */}
                          {showDomainPicker === s.id && (
                            <div className="absolute top-8 right-0 bg-card border border-border rounded-lg shadow-lg p-3 z-50 w-72">
                              <p className="text-xs font-medium text-foreground mb-2">Assign at least one life domain before accepting:</p>
                              <div className="space-y-1 max-h-48 overflow-y-auto">
                                {LIFE_DOMAINS.map(d => (
                                  <label key={d} className="flex items-center gap-1.5 text-[11px] cursor-pointer">
                                    <Checkbox
                                      checked={(domainOverrides[s.id] || []).includes(d)}
                                      onCheckedChange={() => toggleDomain(s.id, d)}
                                    />
                                    {d}
                                  </label>
                                ))}
                              </div>
                              <div className="flex gap-2 mt-2">
                                <Button
                                  size="sm"
                                  className="flex-1 text-xs h-7"
                                  disabled={!(domainOverrides[s.id]?.length)}
                                  onClick={() => {
                                    acceptSuggestion(s.id, domainOverrides[s.id]);
                                    setShowDomainPicker(null);
                                  }}
                                >
                                  Accept
                                </Button>
                                <Button
                                  size="sm"
                                  variant="outline"
                                  className="text-xs h-7"
                                  onClick={() => setShowDomainPicker(null)}
                                >
                                  Cancel
                                </Button>
                              </div>
                            </div>
                          )}

                          {showNotesFor === s.id && (
                            <div className="absolute top-8 right-0 bg-card border border-border rounded-lg shadow-lg p-3 z-50 w-64">
                              <Textarea
                                placeholder="Reviewer notes..."
                                value={notesMap[s.id] || ''}
                                onChange={e => setNotesMap(prev => ({ ...prev, [s.id]: e.target.value }))}
                                rows={3}
                                className="text-xs"
                              />
                              <Button
                                size="sm"
                                className="mt-2 w-full text-xs h-7"
                                onClick={() => {
                                  updateSuggestion(s.id, { status: 'needs_changes', reviewer_notes: notesMap[s.id] });
                                  setShowNotesFor(null);
                                }}
                              >
                                Send Notes
                              </Button>
                            </div>
                          )}
                        </div>
                      ) : (
                        <span className="text-xs text-muted-foreground">—</span>
                      )}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        )}
      </div>
    </div>
  );
};

export default Admin;
