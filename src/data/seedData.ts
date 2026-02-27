export interface Tool {
  id: string;
  name: string;
  category: string;
  description: string;
  link?: string;
  tags?: string[];
  created_at?: string;
}

export interface Suggestion {
  id: string;
  name: string;
  category: string;
  description: string;
  link?: string;
  tags?: string[];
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

let idCounter = 1;
const id = () => String(idCounter++);

export const SEED_TOOLS: Tool[] = [
  { id: id(), name: "Copilot", category: "Generative text tools", description: "Conversational AI assistant and productivity support" },
  { id: id(), name: "ChatGPT", category: "Generative text tools", description: "General purpose conversational AI and content generation" },
  { id: id(), name: "Claude", category: "Generative text tools", description: "Large language model focused on reasoning and long documents" },
  { id: id(), name: "Gemini", category: "Generative text tools", description: "Multimodal AI assistant and research support" },
  { id: id(), name: "Perplexity AI", category: "Generative text tools", description: "AI search engine with cited answers" },
  { id: id(), name: "Comet", category: "AI in-built browsers", description: "AI assisted web browsing and research environment" },
  { id: id(), name: "Atlas", category: "AI in-built browsers", description: "AI browsing and research workspace inside ChatGPT" },
  { id: id(), name: "LM Studio", category: "Local AI on your computer", description: "Run large language models locally on your device" },
  { id: id(), name: "DALL·E", category: "Generative image tools", description: "Text to image generation" },
  { id: id(), name: "Midjourney", category: "Generative image tools", description: "High fidelity artistic image generation" },
  { id: id(), name: "Stable Diffusion", category: "Generative image tools", description: "Open source image generation" },
  { id: id(), name: "Firefly", category: "Generative image tools", description: "Commercial safe generative image creation" },
  { id: id(), name: "Canva AI", category: "Generative image tools", description: "AI assisted image and design creation" },
  { id: id(), name: "Runway Gen-3", category: "Generative video tools", description: "Text to video generation" },
  { id: id(), name: "Pika", category: "Generative video tools", description: "Prompt based video creation" },
  { id: id(), name: "Synthesia", category: "Generative video tools", description: "AI avatar video generation" },
  { id: id(), name: "Dream Machine", category: "Generative video tools", description: "AI video generation from prompts" },
  { id: id(), name: "Descript", category: "Generative video tools", description: "AI assisted editing and overdubbing" },
  { id: id(), name: "HeyGen", category: "Generative video tools", description: "AI talking avatars and video presentation generation" },
  { id: id(), name: "LipsyncAI", category: "Generative video tools", description: "Automated lip synchronisation for generated video" },
  { id: id(), name: "NotebookLM", category: "Text to speech summary tools", description: "AI research assistant and audio summaries" },
  { id: id(), name: "Google Translate", category: "Translation tools", description: "Machine translation between languages" },
  { id: id(), name: "ElevenLabs", category: "Audio, music, and voice generation", description: "Voice cloning and text to speech" },
  { id: id(), name: "Whisper", category: "Audio, music, and voice generation", description: "Speech to text transcription" },
  { id: id(), name: "AIVA", category: "Audio, music, and voice generation", description: "AI music composition" },
  { id: id(), name: "Suno", category: "Audio, music, and voice generation", description: "Text to song generation" },
  { id: id(), name: "GitHub Copilot", category: "Coding and development assistants", description: "AI code completion and generation" },
  { id: id(), name: "Ghostwriter", category: "Coding and development assistants", description: "In editor AI coding assistant" },
  { id: id(), name: "CodeWhisperer", category: "Coding and development assistants", description: "AI coding assistant for AWS workflows" },
  { id: id(), name: "Tabnine", category: "Coding and development assistants", description: "Predictive code completions" },
  { id: id(), name: "Cursor", category: "Coding and development assistants", description: "AI native development environment" },
  { id: id(), name: "Notion AI", category: "Productivity and knowledge management", description: "Integrated workspace AI" },
  { id: id(), name: "Coda AI", category: "Productivity and knowledge management", description: "Document automation and workflow logic" },
  { id: id(), name: "Slack AI", category: "Productivity and knowledge management", description: "AI workplace assistant and summaries" },
  { id: id(), name: "Zapier AI", category: "Productivity and knowledge management", description: "Automation and workflow orchestration" },
  { id: id(), name: "Beautiful.ai", category: "Presentation and slide generation", description: "AI slide design" },
  { id: id(), name: "Gamma", category: "Presentation and slide generation", description: "Documents to presentations automation" },
  { id: id(), name: "Spline AI", category: "3D and design", description: "Text to 3D scene generation" },
  { id: id(), name: "ResearchRabbit", category: "Research mapping and evidence synthesis", description: "Visualising literature and citation networks" },
  { id: id(), name: "Consensus", category: "Research mapping and evidence synthesis", description: "Evidence based answers from research" },
  { id: id(), name: "Elicit", category: "Research mapping and evidence synthesis", description: "Literature review automation" },
  { id: id(), name: "Scite", category: "Research mapping and evidence synthesis", description: "Citation context and verification" },
  { id: id(), name: "Connected Papers", category: "Research mapping and evidence synthesis", description: "Graph based paper exploration" },
  { id: id(), name: "Semantic Scholar", category: "Research mapping and evidence synthesis", description: "AI enhanced literature search" },
  { id: id(), name: "Paperpal", category: "Academic writing and review", description: "Academic writing enhancement" },
  { id: id(), name: "Thesify", category: "Academic writing and review", description: "Editing and structured feedback" },
  { id: id(), name: "GrammarlyGO", category: "Academic writing and review", description: "AI writing assistant" },
  { id: id(), name: "QuillBot", category: "Academic writing and review", description: "Paraphrasing and summarisation" },
  { id: id(), name: "Writefull", category: "Academic writing and review", description: "AI support for research writing" },
];
