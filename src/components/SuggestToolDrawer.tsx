import { useState } from 'react';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription } from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { useApp } from '@/context/AppContext';
import { CATEGORY_COLORS, AVAILABLE_TAGS, LIFE_DOMAINS, IMPACT_TAGS } from '@/data/seedData';
import { CheckCircle2 } from 'lucide-react';

interface Props {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const SuggestToolDrawer = ({ open, onOpenChange }: Props) => {
  const { tools, addSuggestion } = useApp();
  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState('');
  const [category, setCategory] = useState('');
  const [newCategory, setNewCategory] = useState('');
  const [description, setDescription] = useState('');
  const [link, setLink] = useState('');
  const [tags, setTags] = useState<string[]>([]);
  const [lifeDomains, setLifeDomains] = useState<string[]>([]);
  const [impactTags, setImpactTags] = useState<string[]>([]);
  const [email, setEmail] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});

  const categories = Object.keys(CATEGORY_COLORS);
  const isNewCategory = category === '__new__';
  const finalCategory = isNewCategory ? newCategory : category;

  const isValidUrl = (str: string) => {
    try { new URL(str); return true; } catch { return false; }
  };

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!name.trim()) errs.name = 'Tool name is required';
    if (!finalCategory.trim()) errs.category = 'Category is required';
    if (!description.trim()) errs.description = 'Description is required';
    if (description.trim().length > 150) errs.description = 'Keep it to one sentence (150 chars max)';
    if (link && !isValidUrl(link)) errs.link = 'Please enter a valid URL';
    if (tools.some(t => t.name.toLowerCase() === name.trim().toLowerCase())) errs.name = 'A tool with this name already exists';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = () => {
    if (!validate()) return;
    addSuggestion({
      name: name.trim(),
      category: finalCategory.trim(),
      description: description.trim(),
      link: link.trim() || undefined,
      tags: tags.length > 0 ? tags : undefined,
      life_domains: lifeDomains.length > 0 ? lifeDomains : undefined,
      impact_tags: impactTags.length > 0 ? impactTags : undefined,
      submitter_email: email.trim() || undefined,
    });
    setSubmitted(true);
  };

  const handleClose = (isOpen: boolean) => {
    if (!isOpen) {
      setTimeout(() => {
        setSubmitted(false);
        setName(''); setCategory(''); setNewCategory('');
        setDescription(''); setLink(''); setTags([]);
        setLifeDomains([]); setImpactTags([]);
        setEmail(''); setErrors({});
      }, 300);
    }
    onOpenChange(isOpen);
  };

  return (
    <Sheet open={open} onOpenChange={handleClose}>
      <SheetContent className="w-[400px] sm:w-[440px] overflow-y-auto">
        <SheetHeader>
          <SheetTitle>Suggest a Tool</SheetTitle>
          <SheetDescription>Submit an AI tool to be reviewed and added to the map.</SheetDescription>
        </SheetHeader>

        {submitted ? (
          <div className="flex flex-col items-center justify-center py-12 text-center">
            <CheckCircle2 className="h-12 w-12 mb-4" style={{ color: '#10b981' }} />
            <h3 className="text-lg font-semibold text-foreground mb-2">Thanks!</h3>
            <p className="text-sm text-muted-foreground">Your suggestion has been submitted for review.</p>
          </div>
        ) : (
          <div className="space-y-4 mt-6">
            <div>
              <Label htmlFor="tool-name">Tool name *</Label>
              <Input id="tool-name" value={name} onChange={e => setName(e.target.value)} placeholder="e.g. Lovable" />
              {errors.name && <p className="text-xs text-destructive mt-1">{errors.name}</p>}
            </div>

            <div>
              <Label htmlFor="tool-category">Category *</Label>
              <Select value={category} onValueChange={setCategory}>
                <SelectTrigger><SelectValue placeholder="Select a category" /></SelectTrigger>
                <SelectContent>
                  {categories.map(c => (
                    <SelectItem key={c} value={c}>{c}</SelectItem>
                  ))}
                  <SelectItem value="__new__">+ New category</SelectItem>
                </SelectContent>
              </Select>
              {isNewCategory && (
                <Input className="mt-2" value={newCategory} onChange={e => setNewCategory(e.target.value)} placeholder="New category name" />
              )}
              {errors.category && <p className="text-xs text-destructive mt-1">{errors.category}</p>}
            </div>

            <div>
              <Label htmlFor="tool-desc">Description (one sentence) *</Label>
              <Textarea id="tool-desc" value={description} onChange={e => setDescription(e.target.value)} placeholder="What does this tool do?" rows={2} />
              {errors.description && <p className="text-xs text-destructive mt-1">{errors.description}</p>}
            </div>

            <div>
              <Label htmlFor="tool-link">Website link</Label>
              <Input id="tool-link" value={link} onChange={e => setLink(e.target.value)} placeholder="https://..." />
              {errors.link && <p className="text-xs text-destructive mt-1">{errors.link}</p>}
            </div>

            <div>
              <Label>Life domains this supports</Label>
              <div className="grid grid-cols-2 gap-1.5 mt-1.5">
                {LIFE_DOMAINS.map(d => (
                  <label key={d} className="flex items-center gap-1.5 text-[11px] cursor-pointer">
                    <Checkbox
                      checked={lifeDomains.includes(d)}
                      onCheckedChange={(checked) => {
                        setLifeDomains(prev => checked ? [...prev, d] : prev.filter(x => x !== d));
                      }}
                    />
                    {d}
                  </label>
                ))}
              </div>
            </div>

            <div>
              <Label>Impact tags</Label>
              <div className="grid grid-cols-2 gap-1.5 mt-1.5">
                {IMPACT_TAGS.map(tag => (
                  <label key={tag} className="flex items-center gap-1.5 text-[11px] cursor-pointer">
                    <Checkbox
                      checked={impactTags.includes(tag)}
                      onCheckedChange={(checked) => {
                        setImpactTags(prev => checked ? [...prev, tag] : prev.filter(x => x !== tag));
                      }}
                    />
                    {tag}
                  </label>
                ))}
              </div>
            </div>

            <div>
              <Label>What does it help with?</Label>
              <div className="grid grid-cols-3 gap-2 mt-1.5">
                {AVAILABLE_TAGS.map(tag => (
                  <label key={tag} className="flex items-center gap-1.5 text-xs cursor-pointer">
                    <Checkbox
                      checked={tags.includes(tag)}
                      onCheckedChange={(checked) => {
                        setTags(prev => checked ? [...prev, tag] : prev.filter(t => t !== tag));
                      }}
                    />
                    {tag}
                  </label>
                ))}
              </div>
            </div>

            <div>
              <Label htmlFor="tool-email">Your email (optional)</Label>
              <Input id="tool-email" type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="you@example.com" />
            </div>

            <Button onClick={handleSubmit} className="w-full">Submit Suggestion</Button>
            <p className="text-[11px] text-muted-foreground text-center">
              Submitting a suggestion does not guarantee it will be added.
            </p>
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
};

export default SuggestToolDrawer;
