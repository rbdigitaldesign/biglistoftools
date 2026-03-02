import { useState, useCallback } from 'react';
import confetti from 'canvas-confetti';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription } from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { useApp } from '@/context/AppContext';
import { CATEGORY_COLORS, LIFE_DOMAINS, IMPACT_TAGS } from '@/data/seedData';
import { CheckCircle2, ArrowRight, ArrowLeft, Sparkles, Link2, Tag, Send } from 'lucide-react';

interface Props {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const STEPS = [
  { label: 'Basics', icon: Sparkles, description: 'What tool are you suggesting?' },
  { label: 'Details', icon: Tag, description: 'Help us understand it better' },
  { label: 'Submit', icon: Send, description: 'Almost there!' },
];

const SuggestToolDrawer = ({ open, onOpenChange }: Props) => {
  const { tools, addSuggestion } = useApp();
  const [submitted, setSubmitted] = useState(false);
  const [step, setStep] = useState(0);
  const [name, setName] = useState('');
  const [category, setCategory] = useState('');
  const [newCategory, setNewCategory] = useState('');
  const [description, setDescription] = useState('');
  const [link, setLink] = useState('');
  const [lifeDomains, setLifeDomains] = useState<string[]>([]);
  const [impactTags, setImpactTags] = useState<string[]>([]);
  const [email, setEmail] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});

  const categories = Object.keys(CATEGORY_COLORS);
  const isNewCategory = category === '__new__';
  const finalCategory = isNewCategory ? newCategory : category;

  const isValidUrl = (str: string) => {
    const withProtocol = str.match(/^https?:\/\//) ? str : `https://${str}`;
    try { new URL(withProtocol); return true; } catch { return false; }
  };

  const validateStep = (s: number) => {
    const errs: Record<string, string> = {};
    if (s === 0) {
      if (!name.trim()) errs.name = 'Tool name is required';
      if (tools.some(t => t.name.toLowerCase() === name.trim().toLowerCase())) errs.name = 'This tool already exists on the map!';
      if (link && !isValidUrl(link)) errs.link = 'Please enter a valid URL';
    }
    if (s === 1) {
      if (!finalCategory.trim()) errs.category = 'Pick a category';
      if (!description.trim()) errs.description = 'A short description is required';
      if (description.trim().length > 150) errs.description = 'Keep it to one sentence (150 chars max)';
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const next = () => {
    if (validateStep(step)) setStep(s => Math.min(s + 1, 2));
  };
  const back = () => setStep(s => Math.max(s - 1, 0));

  const handleSubmit = () => {
    addSuggestion({
      name: name.trim(),
      category: finalCategory.trim(),
      description: description.trim(),
      link: link.trim() || undefined,
      tags: [],
      life_domains: lifeDomains.length > 0 ? lifeDomains : undefined,
      impact_tags: impactTags.length > 0 ? impactTags : undefined,
      submitter_email: email.trim() || undefined,
    });
    setSubmitted(true);
    // Fire confetti
    confetti({ particleCount: 80, spread: 70, origin: { y: 0.6 } });
    setTimeout(() => confetti({ particleCount: 40, spread: 100, origin: { y: 0.5 } }), 250);
  };

  const handleClose = (isOpen: boolean) => {
    if (!isOpen) {
      setTimeout(() => {
        setSubmitted(false); setStep(0);
        setName(''); setCategory(''); setNewCategory('');
        setDescription(''); setLink('');
        setLifeDomains([]); setImpactTags([]);
        setEmail(''); setErrors({});
      }, 300);
    }
    onOpenChange(isOpen);
  };

  const toggleDomain = (d: string) =>
    setLifeDomains(prev => prev.includes(d) ? prev.filter(x => x !== d) : [...prev, d]);
  const toggleImpact = (t: string) =>
    setImpactTags(prev => prev.includes(t) ? prev.filter(x => x !== t) : [...prev, t]);

  const progress = submitted ? 100 : ((step + 1) / STEPS.length) * 100;

  return (
    <Sheet open={open} onOpenChange={handleClose}>
      <SheetContent className="w-full sm:w-[440px] overflow-y-auto p-0">
        {/* Progress bar */}
        <div className="h-1 bg-muted w-full">
          <div
            className="h-full bg-primary transition-all duration-500 ease-out rounded-r-full"
            style={{ width: `${progress}%` }}
          />
        </div>

        <div className="px-6 pt-5 pb-6">
          <SheetHeader className="mb-1">
            <SheetTitle className="text-lg">Suggest a Tool</SheetTitle>
            <SheetDescription className="text-xs">
              Know an AI tool students should try? Tell us about it.
            </SheetDescription>
          </SheetHeader>

          {submitted ? (
            <div className="flex flex-col items-center justify-center py-16 text-center animate-fade-in">
              <div className="w-16 h-16 rounded-full bg-accent/20 flex items-center justify-center mb-5">
                <CheckCircle2 className="h-8 w-8 text-accent" />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-2">You're awesome!</h3>
              <p className="text-sm text-muted-foreground max-w-[260px]">
                Your suggestion has been submitted. We'll review it and add it to the map if it's a good fit.
              </p>
              <Button variant="outline" className="mt-8" onClick={() => handleClose(false)}>
                Close
              </Button>
            </div>
          ) : (
            <>
              {/* Step indicator */}
              <div className="flex items-center gap-2 mt-4 mb-6">
                {STEPS.map((s, i) => {
                  const Icon = s.icon;
                  const isActive = i === step;
                  const isDone = i < step;
                  return (
                    <div key={i} className="flex items-center gap-2 flex-1">
                      <div className={`
                        w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-all duration-300
                        ${isActive ? 'bg-primary text-primary-foreground scale-110' : isDone ? 'bg-primary/20 text-primary' : 'bg-muted text-muted-foreground'}
                      `}>
                        {isDone ? <CheckCircle2 className="h-4 w-4" /> : <Icon className="h-4 w-4" />}
                      </div>
                      <div className={`text-[10px] font-medium leading-tight ${isActive ? 'text-foreground' : 'text-muted-foreground'}`}>
                        {s.label}
                      </div>
                      {i < STEPS.length - 1 && (
                        <div className={`flex-1 h-px ${isDone ? 'bg-primary/30' : 'bg-border'}`} />
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Step content */}
              <div className="min-h-[280px]">
                {step === 0 && (
                  <div className="space-y-5 animate-fade-in">
                    <p className="text-xs text-muted-foreground">{STEPS[0].description}</p>
                    <div>
                      <Label htmlFor="tool-name" className="text-sm font-medium">Tool name *</Label>
                      <Input
                        id="tool-name"
                        value={name}
                        onChange={e => { setName(e.target.value); setErrors(prev => ({ ...prev, name: '' })); }}
                        placeholder="e.g. Notion AI, Perplexity, Gamma"
                        className="mt-1.5"
                        autoFocus
                      />
                      {errors.name && <p className="text-xs text-destructive mt-1">{errors.name}</p>}
                    </div>
                    <div>
                      <Label htmlFor="tool-link" className="text-sm font-medium flex items-center gap-1.5">
                        <Link2 className="h-3.5 w-3.5" /> Website link
                      </Label>
                      <Input
                        id="tool-link"
                        value={link}
                        onChange={e => { setLink(e.target.value); setErrors(prev => ({ ...prev, link: '' })); }}
                        placeholder="https://..."
                        className="mt-1.5"
                      />
                      {errors.link && <p className="text-xs text-destructive mt-1">{errors.link}</p>}
                      <p className="text-[10px] text-muted-foreground mt-1">Optional but helps us verify the tool</p>
                    </div>
                  </div>
                )}

                {step === 1 && (
                  <div className="space-y-5 animate-fade-in">
                    <p className="text-xs text-muted-foreground">{STEPS[1].description}</p>
                    <div>
                      <Label className="text-sm font-medium">Category *</Label>
                      <Select value={category} onValueChange={v => { setCategory(v); setErrors(prev => ({ ...prev, category: '' })); }}>
                        <SelectTrigger className="mt-1.5"><SelectValue placeholder="What type of tool is it?" /></SelectTrigger>
                        <SelectContent>
                          {categories.map(c => (
                            <SelectItem key={c} value={c}>{c}</SelectItem>
                          ))}
                          <SelectItem value="__new__">+ Suggest new category</SelectItem>
                        </SelectContent>
                      </Select>
                      {isNewCategory && (
                        <Input className="mt-2" value={newCategory} onChange={e => setNewCategory(e.target.value)} placeholder="New category name" />
                      )}
                      {errors.category && <p className="text-xs text-destructive mt-1">{errors.category}</p>}
                    </div>
                    <div>
                      <Label htmlFor="tool-desc" className="text-sm font-medium">What does it do? *</Label>
                      <Textarea
                        id="tool-desc"
                        value={description}
                        onChange={e => { setDescription(e.target.value); setErrors(prev => ({ ...prev, description: '' })); }}
                        placeholder="One sentence — e.g. 'AI-powered note-taking that summarises lectures automatically'"
                        rows={2}
                        className="mt-1.5 resize-none"
                      />
                      <div className="flex justify-between mt-1">
                        {errors.description ? (
                          <p className="text-xs text-destructive">{errors.description}</p>
                        ) : (
                          <span />
                        )}
                        <span className={`text-[10px] ${description.length > 150 ? 'text-destructive' : 'text-muted-foreground'}`}>
                          {description.length}/150
                        </span>
                      </div>
                    </div>
                  </div>
                )}

                {step === 2 && (
                  <div className="space-y-5 animate-fade-in">
                    <p className="text-xs text-muted-foreground">These are optional but help us place the tool on the map accurately.</p>

                    <div>
                      <Label className="text-sm font-medium mb-2 block">Which areas of student life does it support?</Label>
                      <div className="flex flex-wrap gap-1.5">
                        {LIFE_DOMAINS.map(d => (
                          <Badge
                            key={d}
                            variant={lifeDomains.includes(d) ? 'default' : 'outline'}
                            className={`cursor-pointer text-[11px] transition-all ${
                              lifeDomains.includes(d)
                                ? 'bg-primary text-primary-foreground hover:bg-primary/90'
                                : 'hover:bg-muted'
                            }`}
                            onClick={() => toggleDomain(d)}
                          >
                            {d}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    <div>
                      <Label className="text-sm font-medium mb-2 block">What's the main benefit?</Label>
                      <div className="flex flex-wrap gap-1.5">
                        {IMPACT_TAGS.map(t => (
                          <Badge
                            key={t}
                            variant={impactTags.includes(t) ? 'default' : 'outline'}
                            className={`cursor-pointer text-[11px] transition-all ${
                              impactTags.includes(t)
                                ? 'bg-accent text-accent-foreground hover:bg-accent/90'
                                : 'hover:bg-muted'
                            }`}
                            onClick={() => toggleImpact(t)}
                          >
                            {t}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    <div>
                      <Label htmlFor="tool-email" className="text-sm font-medium">Your email</Label>
                      <Input
                        id="tool-email"
                        type="email"
                        value={email}
                        onChange={e => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="mt-1.5"
                      />
                      <p className="text-[10px] text-muted-foreground mt-1">Optional — we'll let you know if your tool gets added</p>
                    </div>
                  </div>
                )}
              </div>

              {/* Navigation */}
              <div className="flex gap-3 mt-6 pt-4 border-t border-border">
                {step > 0 && (
                  <Button variant="ghost" onClick={back} className="gap-1.5">
                    <ArrowLeft className="h-4 w-4" /> Back
                  </Button>
                )}
                <div className="flex-1" />
                {step < 2 ? (
                  <Button onClick={next} className="gap-1.5">
                    Continue <ArrowRight className="h-4 w-4" />
                  </Button>
                ) : (
                  <Button onClick={handleSubmit} className="gap-1.5">
                    <Send className="h-4 w-4" /> Submit
                  </Button>
                )}
              </div>

              <p className="text-[10px] text-muted-foreground text-center mt-3">
                Submissions are reviewed before appearing on the map.
              </p>
            </>
          )}
        </div>
      </SheetContent>
    </Sheet>
  );
};

export default SuggestToolDrawer;