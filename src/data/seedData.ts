export interface Tool {
  id: string;
  name: string;
  category: string;
  description: string;
  link?: string;
  tags?: string[];
  life_domains?: string[];
  impact_tags?: string[];
  student_examples?: string[];
  created_at?: string;
}

export interface Suggestion {
  id: string;
  name: string;
  category: string;
  description: string;
  link?: string;
  tags?: string[];
  life_domains?: string[];
  impact_tags?: string[];
  submitter_email?: string;
  submitted_at: string;
  status: 'pending' | 'accepted' | 'rejected' | 'needs_changes';
  reviewer_notes?: string;
  reviewed_at?: string;
}

export const AVAILABLE_TAGS = [
  'writing', 'research', 'coding', 'images', 'video',
  'audio', 'productivity', 'presentations', '3d', 'translation',
];

export const LIFE_DOMAINS = [
  'Learning and study',
  'Research and academic work',
  'Productivity and organisation',
  'Communication and collaboration',
  'Creativity and expression',
  'Career and employability',
  'Wellbeing and personal growth',
  'Daily living and practical tasks',
  'Digital skills and development',
] as const;

export type LifeDomain = typeof LIFE_DOMAINS[number];

export const IMPACT_TAGS = [
  'Saves time',
  'Improves quality',
  'Reduces stress',
  'Supports creativity',
  'Improves understanding',
  'Automates routine work',
] as const;

export type ImpactTag = typeof IMPACT_TAGS[number];

export const DOMAIN_COLORS: Record<string, { color: string; light: string }> = {
  'Learning and study': { color: '#3b82f6', light: '#dbeafe' },
  'Research and academic work': { color: '#0d9488', light: '#ccfbf1' },
  'Productivity and organisation': { color: '#6366f1', light: '#e0e7ff' },
  'Communication and collaboration': { color: '#f59e0b', light: '#fef3c7' },
  'Creativity and expression': { color: '#f43f5e', light: '#ffe4e6' },
  'Career and employability': { color: '#8b5cf6', light: '#ede9fe' },
  'Wellbeing and personal growth': { color: '#10b981', light: '#d1fae5' },
  'Daily living and practical tasks': { color: '#f97316', light: '#ffedd5' },
  'Digital skills and development': { color: '#06b6d4', light: '#cffafe' },
};

export const CATEGORY_COLORS: Record<string, { color: string; light: string }> = {
  "Generative text tools": { color: "#3b82f6", light: "#dbeafe" },
  "AI in-built browsers": { color: "#14b8a6", light: "#ccfbf1" },
  "Local AI on your computer": { color: "#8b5cf6", light: "#ede9fe" },
  "Generative image tools": { color: "#f43f5e", light: "#ffe4e6" },
  "Generative video tools": { color: "#a855f7", light: "#f3e8ff" },
  "Text to speech summary tools": { color: "#f59e0b", light: "#fef3c7" },
  "Translation tools": { color: "#10b981", light: "#d1fae5" },
  "Audio, music, and voice generation": { color: "#f97316", light: "#ffedd5" },
  "Coding and development assistants": { color: "#06b6d4", light: "#cffafe" },
  "Productivity and knowledge management": { color: "#6366f1", light: "#e0e7ff" },
  "Presentation and slide generation": { color: "#84cc16", light: "#ecfccb" },
  "3D and design": { color: "#d946ef", light: "#fae8ff" },
  "Research mapping and evidence synthesis": { color: "#0d9488", light: "#ccfbf1" },
  "Academic writing and review": { color: "#2563eb", light: "#dbeafe" },
};

export interface Scenario {
  id: string;
  name: string;
  description: string;
  domains: string[];
  tools: string[];
  workflow: string[];
}

export const SCENARIOS: Scenario[] = [
  {
    id: 'assignment',
    name: 'Preparing for an assignment',
    description: 'From research to final submission',
    domains: ['Research and academic work', 'Learning and study', 'Productivity and organisation'],
    tools: ['ChatGPT', 'Claude', 'Perplexity AI', 'ResearchRabbit', 'Elicit', 'Semantic Scholar', 'Notion AI', 'GrammarlyGO', 'QuillBot', 'Paperpal'],
    workflow: [
      'Search for sources using Perplexity AI or Semantic Scholar',
      'Map the literature with ResearchRabbit or Connected Papers',
      'Summarise key papers with Elicit or NotebookLM',
      'Draft your argument with Claude or ChatGPT for brainstorming',
      'Refine your writing with GrammarlyGO or Paperpal',
      'Organise references and notes in Notion AI',
    ],
  },
  {
    id: 'group-work',
    name: 'Managing group work',
    description: 'Coordinate, communicate, and deliver together',
    domains: ['Communication and collaboration', 'Productivity and organisation', 'Creativity and expression'],
    tools: ['Slack AI', 'Notion AI', 'Coda AI', 'Zapier AI', 'ChatGPT', 'Gamma', 'Beautiful.ai', 'Canva AI'],
    workflow: [
      'Set up a shared workspace in Notion AI or Coda AI',
      'Use Slack AI for team communication and summaries',
      'Automate task reminders with Zapier AI',
      'Brainstorm ideas with ChatGPT',
      'Create the presentation with Gamma or Beautiful.ai',
      'Design visuals with Canva AI',
    ],
  },
  {
    id: 'career',
    name: 'Planning a career move',
    description: 'Explore opportunities and prepare applications',
    domains: ['Career and employability', 'Communication and collaboration', 'Learning and study'],
    tools: ['ChatGPT', 'Claude', 'Copilot', 'GrammarlyGO', 'Notion AI', 'Canva AI'],
    workflow: [
      'Research career paths and skills with ChatGPT or Claude',
      'Draft your CV and cover letter with Copilot',
      'Polish language with GrammarlyGO',
      'Design a portfolio or visual CV with Canva AI',
      'Track applications and deadlines in Notion AI',
    ],
  },
  {
    id: 'new-skill',
    name: 'Learning a new skill',
    description: 'Pick up a new skill with AI guidance',
    domains: ['Learning and study', 'Digital skills and development', 'Wellbeing and personal growth'],
    tools: ['ChatGPT', 'Claude', 'Perplexity AI', 'NotebookLM', 'GitHub Copilot', 'Cursor', 'LM Studio'],
    workflow: [
      'Ask ChatGPT or Claude to create a learning roadmap',
      'Find tutorials and resources with Perplexity AI',
      'Summarise long guides with NotebookLM',
      'Practice coding with GitHub Copilot or Cursor',
      'Experiment locally with LM Studio',
    ],
  },
  {
    id: 'organised',
    name: 'Staying organised this semester',
    description: 'Keep on top of deadlines and tasks',
    domains: ['Productivity and organisation', 'Wellbeing and personal growth', 'Daily living and practical tasks'],
    tools: ['Notion AI', 'Coda AI', 'Zapier AI', 'Slack AI', 'ChatGPT', 'Google Translate'],
    workflow: [
      'Set up a semester planner in Notion AI',
      'Automate recurring reminders with Zapier AI',
      'Use Coda AI for assignment tracking',
      'Summarise meeting notes with Slack AI',
      'Plan your week with ChatGPT',
    ],
  },
  {
    id: 'content-creation',
    name: 'Creating content or media',
    description: 'Produce images, video, and audio content',
    domains: ['Creativity and expression', 'Communication and collaboration', 'Digital skills and development'],
    tools: ['Midjourney', 'DALL·E', 'Canva AI', 'Runway Gen-3', 'Pika', 'Descript', 'ElevenLabs', 'Suno', 'HeyGen', 'Synthesia'],
    workflow: [
      'Generate concept images with Midjourney or DALL·E',
      'Design layouts and graphics with Canva AI',
      'Create video content with Runway Gen-3 or Pika',
      'Edit and polish video with Descript',
      'Add voiceover with ElevenLabs',
      'Create music or audio with Suno',
    ],
  },
  {
    id: 'info-overload',
    name: 'Handling information overload',
    description: 'Cut through noise and find what matters',
    domains: ['Research and academic work', 'Learning and study', 'Wellbeing and personal growth'],
    tools: ['Perplexity AI', 'NotebookLM', 'Elicit', 'Consensus', 'Claude', 'QuillBot', 'Whisper'],
    workflow: [
      'Use Perplexity AI for focused answers with citations',
      'Summarise long papers with NotebookLM or Elicit',
      'Find consensus in research with Consensus',
      'Ask Claude to extract key points from long documents',
      'Condense notes with QuillBot',
      'Transcribe lectures with Whisper for later review',
    ],
  },
];

export interface TimeSegment {
  id: string;
  label: string;
  time: string;
  description: string;
  domains: string[];
  tools: string[];
}

export const DAY_TIMELINE: TimeSegment[] = [
  {
    id: 'morning',
    label: 'Morning',
    time: '7–9am',
    description: 'Start your day organised and prepared',
    domains: ['Productivity and organisation', 'Daily living and practical tasks', 'Wellbeing and personal growth'],
    tools: ['Notion AI', 'ChatGPT', 'Google Translate', 'Zapier AI'],
  },
  {
    id: 'classes',
    label: 'Classes',
    time: '9am–12pm',
    description: 'Capture and understand lecture content',
    domains: ['Learning and study', 'Communication and collaboration'],
    tools: ['Whisper', 'NotebookLM', 'ChatGPT', 'Claude', 'Copilot'],
  },
  {
    id: 'study',
    label: 'Study session',
    time: '1–3pm',
    description: 'Deep work on assignments and research',
    domains: ['Research and academic work', 'Learning and study', 'Digital skills and development'],
    tools: ['Perplexity AI', 'Elicit', 'ResearchRabbit', 'Semantic Scholar', 'Claude', 'GrammarlyGO', 'Paperpal', 'GitHub Copilot', 'Cursor'],
  },
  {
    id: 'group-work',
    label: 'Group work',
    time: '3–5pm',
    description: 'Collaborate with your team',
    domains: ['Communication and collaboration', 'Creativity and expression', 'Productivity and organisation'],
    tools: ['Slack AI', 'Notion AI', 'Coda AI', 'Gamma', 'Beautiful.ai', 'Canva AI', 'ChatGPT'],
  },
  {
    id: 'personal',
    label: 'Personal time',
    time: '5–8pm',
    description: 'Creative projects and personal interests',
    domains: ['Creativity and expression', 'Wellbeing and personal growth', 'Career and employability'],
    tools: ['Midjourney', 'DALL·E', 'Suno', 'AIVA', 'ElevenLabs', 'Spline AI', 'Canva AI'],
  },
  {
    id: 'planning',
    label: 'Planning tomorrow',
    time: '8–9pm',
    description: 'Review today and plan ahead',
    domains: ['Productivity and organisation', 'Wellbeing and personal growth', 'Daily living and practical tasks'],
    tools: ['Notion AI', 'Zapier AI', 'ChatGPT', 'Coda AI'],
  },
];

let idCounter = 1;
const id = () => String(idCounter++);

export const SEED_TOOLS: Tool[] = [
  {
    id: id(), name: "Copilot", category: "Generative text tools",
    description: "Conversational AI assistant and productivity support",
    link: "https://copilot.microsoft.com",
    life_domains: ['Learning and study', 'Productivity and organisation', 'Career and employability'],
    impact_tags: ['Saves time', 'Improves quality'],
    student_examples: ['Summarise lecture notes quickly', 'Draft emails to supervisors', 'Get help understanding complex topics', 'Prepare for interviews'],
  },
  {
    id: id(), name: "ChatGPT", category: "Generative text tools",
    description: "General purpose conversational AI and content generation",
    link: "https://chat.openai.com",
    life_domains: ['Learning and study', 'Research and academic work', 'Productivity and organisation', 'Communication and collaboration', 'Career and employability', 'Wellbeing and personal growth', 'Daily living and practical tasks'],
    impact_tags: ['Saves time', 'Improves quality', 'Reduces stress', 'Improves understanding'],
    student_examples: ['Brainstorm essay ideas', 'Explain difficult concepts in simple terms', 'Plan your weekly schedule', 'Practice for a job interview'],
  },
  {
    id: id(), name: "Claude", category: "Generative text tools",
    description: "Large language model focused on reasoning and long documents",
    link: "https://claude.ai",
    life_domains: ['Learning and study', 'Research and academic work', 'Productivity and organisation'],
    impact_tags: ['Improves quality', 'Improves understanding', 'Saves time'],
    student_examples: ['Analyse long academic papers', 'Get feedback on essay drafts', 'Understand complex theories', 'Compare different perspectives on a topic'],
  },
  {
    id: id(), name: "Gemini", category: "Generative text tools",
    description: "Multimodal AI assistant and research support",
    link: "https://gemini.google.com",
    life_domains: ['Learning and study', 'Research and academic work', 'Daily living and practical tasks'],
    impact_tags: ['Saves time', 'Improves understanding'],
    student_examples: ['Analyse images and diagrams', 'Search for information across formats', 'Get help with homework problems'],
  },
  {
    id: id(), name: "Perplexity AI", category: "Generative text tools",
    description: "AI search engine with cited answers",
    link: "https://www.perplexity.ai",
    life_domains: ['Research and academic work', 'Learning and study'],
    impact_tags: ['Saves time', 'Improves quality', 'Improves understanding'],
    student_examples: ['Find cited sources for essays', 'Quick fact-checking', 'Explore a new research topic', 'Compare product reviews'],
  },
  {
    id: id(), name: "Comet", category: "AI in-built browsers",
    description: "AI assisted web browsing and research environment",
    link: "https://www.cometbrowser.com",
    life_domains: ['Research and academic work', 'Learning and study', 'Productivity and organisation'],
    impact_tags: ['Saves time', 'Improves understanding'],
    student_examples: ['Research a topic while browsing', 'Summarise web pages as you go'],
  },
  {
    id: id(), name: "Atlas", category: "AI in-built browsers",
    description: "AI browsing and research workspace inside ChatGPT",
    link: "https://chat.openai.com",
    life_domains: ['Research and academic work', 'Learning and study'],
    impact_tags: ['Saves time', 'Improves understanding'],
    student_examples: ['Deep research within ChatGPT', 'Explore interconnected topics'],
  },
  {
    id: id(), name: "LM Studio", category: "Local AI on your computer",
    description: "Run large language models locally on your device",
    link: "https://lmstudio.ai",
    life_domains: ['Digital skills and development', 'Learning and study'],
    impact_tags: ['Improves understanding', 'Supports creativity'],
    student_examples: ['Experiment with AI models offline', 'Learn how LLMs work hands-on'],
  },
  {
    id: id(), name: "DALL·E", category: "Generative image tools",
    description: "Text to image generation",
    link: "https://openai.com/dall-e-3",
    life_domains: ['Creativity and expression', 'Communication and collaboration'],
    impact_tags: ['Supports creativity', 'Saves time'],
    student_examples: ['Create illustrations for presentations', 'Generate concept art for projects', 'Design social media graphics'],
  },
  {
    id: id(), name: "Midjourney", category: "Generative image tools",
    description: "High fidelity artistic image generation",
    link: "https://www.midjourney.com",
    life_domains: ['Creativity and expression'],
    impact_tags: ['Supports creativity', 'Improves quality'],
    student_examples: ['Create high-quality art for portfolios', 'Generate mood boards for design projects'],
  },
  {
    id: id(), name: "Stable Diffusion", category: "Generative image tools",
    description: "Open source image generation",
    link: "https://stability.ai",
    life_domains: ['Creativity and expression', 'Digital skills and development'],
    impact_tags: ['Supports creativity', 'Improves understanding'],
    student_examples: ['Run image generation locally', 'Learn about generative AI techniques'],
  },
  {
    id: id(), name: "Firefly", category: "Generative image tools",
    description: "Commercial safe generative image creation",
    link: "https://firefly.adobe.com",
    life_domains: ['Creativity and expression', 'Career and employability'],
    impact_tags: ['Supports creativity', 'Improves quality'],
    student_examples: ['Create commercially safe images for projects', 'Enhance photos for presentations'],
  },
  {
    id: id(), name: "Canva AI", category: "Generative image tools",
    description: "AI assisted image and design creation",
    link: "https://www.canva.com/ai-image-generator",
    life_domains: ['Creativity and expression', 'Communication and collaboration', 'Career and employability'],
    impact_tags: ['Saves time', 'Supports creativity', 'Improves quality'],
    student_examples: ['Design posters and flyers', 'Create social media content', 'Build a visual CV'],
  },
  {
    id: id(), name: "Runway Gen-3", category: "Generative video tools",
    description: "Text to video generation",
    link: "https://runwayml.com",
    life_domains: ['Creativity and expression'],
    impact_tags: ['Supports creativity', 'Saves time'],
    student_examples: ['Generate video clips for projects', 'Create visual effects for film studies'],
  },
  {
    id: id(), name: "Pika", category: "Generative video tools",
    description: "Prompt based video creation",
    link: "https://pika.art",
    life_domains: ['Creativity and expression'],
    impact_tags: ['Supports creativity', 'Saves time'],
    student_examples: ['Create short video content from text', 'Animate still images for presentations'],
  },
  {
    id: id(), name: "Synthesia", category: "Generative video tools",
    description: "AI avatar video generation",
    link: "https://www.synthesia.io",
    life_domains: ['Creativity and expression', 'Communication and collaboration'],
    impact_tags: ['Saves time', 'Supports creativity'],
    student_examples: ['Create video presentations without filming', 'Make training videos for group projects'],
  },
  {
    id: id(), name: "Dream Machine", category: "Generative video tools",
    description: "AI video generation from prompts",
    link: "https://lumalabs.ai/dream-machine",
    life_domains: ['Creativity and expression'],
    impact_tags: ['Supports creativity'],
    student_examples: ['Generate concept videos', 'Create visual storytelling content'],
  },
  {
    id: id(), name: "Descript", category: "Generative video tools",
    description: "AI assisted editing and overdubbing",
    link: "https://www.descript.com",
    life_domains: ['Creativity and expression', 'Communication and collaboration'],
    impact_tags: ['Saves time', 'Improves quality'],
    student_examples: ['Edit podcast recordings', 'Remove filler words from presentations', 'Overdub corrections in audio'],
  },
  {
    id: id(), name: "HeyGen", category: "Generative video tools",
    description: "AI talking avatars and video presentation generation",
    link: "https://www.heygen.com",
    life_domains: ['Creativity and expression', 'Communication and collaboration', 'Career and employability'],
    impact_tags: ['Saves time', 'Supports creativity'],
    student_examples: ['Create video introductions', 'Make presentation recordings with AI avatars'],
  },
  {
    id: id(), name: "LipsyncAI", category: "Generative video tools",
    description: "Automated lip synchronisation for generated video",
    link: "https://www.lipsync.ai",
    life_domains: ['Creativity and expression'],
    impact_tags: ['Improves quality', 'Supports creativity'],
    student_examples: ['Sync audio to video for film projects', 'Create dubbed content'],
  },
  {
    id: id(), name: "NotebookLM", category: "Text to speech summary tools",
    description: "AI research assistant and audio summaries",
    link: "https://notebooklm.google.com",
    life_domains: ['Learning and study', 'Research and academic work'],
    impact_tags: ['Saves time', 'Improves understanding', 'Reduces stress'],
    student_examples: ['Turn papers into audio summaries for commuting', 'Generate study guides from notes', 'Cross-reference multiple sources quickly'],
  },
  {
    id: id(), name: "Google Translate", category: "Translation tools",
    description: "Machine translation between languages",
    link: "https://translate.google.com",
    life_domains: ['Daily living and practical tasks', 'Communication and collaboration', 'Learning and study'],
    impact_tags: ['Saves time', 'Reduces stress'],
    student_examples: ['Translate study materials', 'Communicate with international peers', 'Understand foreign language sources'],
  },
  {
    id: id(), name: "ElevenLabs", category: "Audio, music, and voice generation",
    description: "Voice cloning and text to speech",
    link: "https://elevenlabs.io",
    life_domains: ['Creativity and expression', 'Communication and collaboration'],
    impact_tags: ['Supports creativity', 'Saves time'],
    student_examples: ['Add narration to video projects', 'Create podcast content', 'Generate voiceovers for presentations'],
  },
  {
    id: id(), name: "Whisper", category: "Audio, music, and voice generation",
    description: "Speech to text transcription",
    link: "https://openai.com/research/whisper",
    life_domains: ['Learning and study', 'Productivity and organisation'],
    impact_tags: ['Saves time', 'Automates routine work'],
    student_examples: ['Transcribe lecture recordings', 'Convert interview audio to text', 'Create meeting notes automatically'],
  },
  {
    id: id(), name: "AIVA", category: "Audio, music, and voice generation",
    description: "AI music composition",
    link: "https://www.aiva.ai",
    life_domains: ['Creativity and expression'],
    impact_tags: ['Supports creativity'],
    student_examples: ['Compose background music for videos', 'Create soundtracks for film projects'],
  },
  {
    id: id(), name: "Suno", category: "Audio, music, and voice generation",
    description: "Text to song generation",
    link: "https://suno.com",
    life_domains: ['Creativity and expression', 'Wellbeing and personal growth'],
    impact_tags: ['Supports creativity'],
    student_examples: ['Create songs for music coursework', 'Make jingles for media projects', 'Explore music creation as a hobby'],
  },
  {
    id: id(), name: "GitHub Copilot", category: "Coding and development assistants",
    description: "AI code completion and generation",
    link: "https://github.com/features/copilot",
    life_domains: ['Digital skills and development', 'Learning and study', 'Career and employability'],
    impact_tags: ['Saves time', 'Automates routine work', 'Improves quality'],
    student_examples: ['Complete coding assignments faster', 'Learn new programming patterns', 'Build portfolio projects'],
  },
  {
    id: id(), name: "Ghostwriter", category: "Coding and development assistants",
    description: "In editor AI coding assistant",
    link: "https://replit.com/ai",
    life_domains: ['Digital skills and development', 'Learning and study'],
    impact_tags: ['Saves time', 'Improves understanding'],
    student_examples: ['Code in the browser with AI help', 'Learn to code interactively'],
  },
  {
    id: id(), name: "CodeWhisperer", category: "Coding and development assistants",
    description: "AI coding assistant for AWS workflows",
    link: "https://aws.amazon.com/q/developer",
    life_domains: ['Digital skills and development', 'Career and employability'],
    impact_tags: ['Saves time', 'Automates routine work'],
    student_examples: ['Build cloud-based projects', 'Learn AWS services with AI guidance'],
  },
  {
    id: id(), name: "Tabnine", category: "Coding and development assistants",
    description: "Predictive code completions",
    link: "https://www.tabnine.com",
    life_domains: ['Digital skills and development'],
    impact_tags: ['Saves time', 'Automates routine work'],
    student_examples: ['Speed up coding assignments', 'Reduce typos and syntax errors'],
  },
  {
    id: id(), name: "Cursor", category: "Coding and development assistants",
    description: "AI native development environment",
    link: "https://cursor.sh",
    life_domains: ['Digital skills and development', 'Learning and study', 'Career and employability'],
    impact_tags: ['Saves time', 'Improves quality', 'Automates routine work'],
    student_examples: ['Build full projects with AI pair programming', 'Refactor and improve code quality', 'Learn new frameworks faster'],
  },
  {
    id: id(), name: "Notion AI", category: "Productivity and knowledge management",
    description: "Integrated workspace AI",
    link: "https://www.notion.so/product/ai",
    life_domains: ['Productivity and organisation', 'Learning and study', 'Communication and collaboration'],
    impact_tags: ['Saves time', 'Automates routine work', 'Reduces stress'],
    student_examples: ['Organise all your coursework in one place', 'Summarise meeting notes', 'Create a semester planner', 'Draft emails and documents'],
  },
  {
    id: id(), name: "Coda AI", category: "Productivity and knowledge management",
    description: "Document automation and workflow logic",
    link: "https://coda.io/product/ai",
    life_domains: ['Productivity and organisation'],
    impact_tags: ['Automates routine work', 'Saves time'],
    student_examples: ['Build automated assignment trackers', 'Create smart to-do lists'],
  },
  {
    id: id(), name: "Slack AI", category: "Productivity and knowledge management",
    description: "AI workplace assistant and summaries",
    link: "https://slack.com/features/ai",
    life_domains: ['Communication and collaboration', 'Productivity and organisation'],
    impact_tags: ['Saves time', 'Reduces stress'],
    student_examples: ['Catch up on group chat summaries', 'Search team conversations efficiently'],
  },
  {
    id: id(), name: "Zapier AI", category: "Productivity and knowledge management",
    description: "Automation and workflow orchestration",
    link: "https://zapier.com/ai",
    life_domains: ['Productivity and organisation', 'Daily living and practical tasks'],
    impact_tags: ['Automates routine work', 'Saves time'],
    student_examples: ['Auto-save email attachments to cloud storage', 'Get deadline reminders across apps'],
  },
  {
    id: id(), name: "Beautiful.ai", category: "Presentation and slide generation",
    description: "AI slide design",
    link: "https://www.beautiful.ai",
    life_domains: ['Communication and collaboration', 'Creativity and expression', 'Career and employability'],
    impact_tags: ['Saves time', 'Improves quality'],
    student_examples: ['Create professional slides quickly', 'Design pitch decks for entrepreneurship modules'],
  },
  {
    id: id(), name: "Gamma", category: "Presentation and slide generation",
    description: "Documents to presentations automation",
    link: "https://gamma.app",
    life_domains: ['Communication and collaboration', 'Creativity and expression', 'Productivity and organisation'],
    impact_tags: ['Saves time', 'Automates routine work'],
    student_examples: ['Turn notes into presentations instantly', 'Create shareable documents for group projects'],
  },
  {
    id: id(), name: "Spline AI", category: "3D and design",
    description: "Text to 3D scene generation",
    link: "https://spline.design",
    life_domains: ['Creativity and expression', 'Digital skills and development'],
    impact_tags: ['Supports creativity', 'Improves quality'],
    student_examples: ['Create 3D models for design courses', 'Build interactive prototypes'],
  },
  {
    id: id(), name: "ResearchRabbit", category: "Research mapping and evidence synthesis",
    description: "Visualising literature and citation networks",
    link: "https://www.researchrabbit.ai",
    life_domains: ['Research and academic work'],
    impact_tags: ['Saves time', 'Improves understanding'],
    student_examples: ['Discover related papers visually', 'Map citation networks for a literature review'],
  },
  {
    id: id(), name: "Consensus", category: "Research mapping and evidence synthesis",
    description: "Evidence based answers from research",
    link: "https://consensus.app",
    life_domains: ['Research and academic work', 'Learning and study'],
    impact_tags: ['Improves understanding', 'Improves quality'],
    student_examples: ['Find evidence-based answers to research questions', 'Check scientific consensus on a topic'],
  },
  {
    id: id(), name: "Elicit", category: "Research mapping and evidence synthesis",
    description: "Literature review automation",
    link: "https://elicit.com",
    life_domains: ['Research and academic work'],
    impact_tags: ['Saves time', 'Automates routine work', 'Improves understanding'],
    student_examples: ['Automate literature search', 'Extract key findings from papers', 'Compare study methods across papers'],
  },
  {
    id: id(), name: "Scite", category: "Research mapping and evidence synthesis",
    description: "Citation context and verification",
    link: "https://scite.ai",
    life_domains: ['Research and academic work'],
    impact_tags: ['Improves quality', 'Improves understanding'],
    student_examples: ['Check if citations support or contradict a claim', 'Verify the reliability of sources'],
  },
  {
    id: id(), name: "Connected Papers", category: "Research mapping and evidence synthesis",
    description: "Graph based paper exploration",
    link: "https://www.connectedpapers.com",
    life_domains: ['Research and academic work'],
    impact_tags: ['Improves understanding', 'Saves time'],
    student_examples: ['Explore papers related to a key article', 'Find seminal papers in a field'],
  },
  {
    id: id(), name: "Semantic Scholar", category: "Research mapping and evidence synthesis",
    description: "AI enhanced literature search",
    link: "https://www.semanticscholar.org",
    life_domains: ['Research and academic work', 'Learning and study'],
    impact_tags: ['Saves time', 'Improves understanding'],
    student_examples: ['Search academic papers with AI-powered relevance', 'Get TLDR summaries of papers'],
  },
  {
    id: id(), name: "Paperpal", category: "Academic writing and review",
    description: "Academic writing enhancement",
    link: "https://paperpal.com",
    life_domains: ['Research and academic work', 'Learning and study'],
    impact_tags: ['Improves quality', 'Reduces stress'],
    student_examples: ['Polish academic writing style', 'Check grammar in research papers'],
  },
  {
    id: id(), name: "Thesify", category: "Academic writing and review",
    description: "Editing and structured feedback",
    link: "https://thesify.ai",
    life_domains: ['Research and academic work', 'Learning and study'],
    impact_tags: ['Improves quality', 'Improves understanding'],
    student_examples: ['Get structured feedback on thesis drafts', 'Improve argument structure'],
  },
  {
    id: id(), name: "GrammarlyGO", category: "Academic writing and review",
    description: "AI writing assistant",
    link: "https://www.grammarly.com",
    life_domains: ['Learning and study', 'Communication and collaboration', 'Career and employability'],
    impact_tags: ['Improves quality', 'Reduces stress', 'Saves time'],
    student_examples: ['Fix grammar in essays', 'Improve tone in professional emails', 'Polish cover letters'],
  },
  {
    id: id(), name: "QuillBot", category: "Academic writing and review",
    description: "Paraphrasing and summarisation",
    link: "https://quillbot.com",
    life_domains: ['Learning and study', 'Research and academic work'],
    impact_tags: ['Saves time', 'Improves quality'],
    student_examples: ['Paraphrase text to avoid plagiarism', 'Summarise long articles', 'Rewrite notes in your own style'],
  },
  {
    id: id(), name: "Writefull", category: "Academic writing and review",
    description: "AI support for research writing",
    link: "https://www.writefull.com",
    life_domains: ['Research and academic work'],
    impact_tags: ['Improves quality'],
    student_examples: ['Check academic language conventions', 'Get suggestions for research writing'],
  },
];
