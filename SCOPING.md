# SCOPING.md — AI Tools Explorer: Technical Specification

> **Live MVP:** [biglistoftools.lovable.app](https://biglistoftools.lovable.app)
>
> This document gives a developer everything needed to recreate this interactive AI tools explorer in any tech stack.

---

## 1. Project Overview

**Purpose:** An interactive, visual explorer of 50+ AI tools curated for university students. Helps students discover tools relevant to their studies, creative work, career planning, and daily life.

**Target audience:** Higher-education students and educators.

**Core experience:** A radial concept map (built with D3.js) where tools are grouped by either "Life Domain" or "Tool Category." Users can browse freely, follow guided scenarios, or walk through a "Day in the Life" timeline. A flat list view is also available.

**Architecture:** Single-page application (SPA), entirely client-side. No backend, no database, no authentication. All data is bundled in the frontend.

---

## 2. Tech Stack (MVP)

| Layer | Technology |
|---|---|
| Framework | React 18 + TypeScript |
| Build | Vite |
| Styling | Tailwind CSS + shadcn/ui components |
| Visualization | D3.js v7 (radial tree layout) |
| State | React Context (`AppContext`) |
| Routing | React Router v6 (`/`, `/admin`) |
| Animations | CSS transitions + D3 transitions |
| Confetti | `canvas-confetti` (suggest-tool success) |

A developer recreating this can substitute any framework/visualization library; the critical elements are the **data model**, **grouping logic**, and **interaction patterns** described below.

---

## 3. Data Model

### 3.1 Tool

The primary entity. ~55 tools ship in the seed dataset.

```typescript
interface Tool {
  id: string;            // UUID
  name: string;          // Display name, e.g. "ChatGPT"
  category: string;      // One of the CATEGORY keys (see §3.5)
  description: string;   // One-line description
  link?: string;         // URL to the tool's website
  tags?: string[];       // Free-form tags (legacy, optional)
  life_domains?: string[];   // 1–N domains from LIFE_DOMAINS (see §3.4)
  impact_tags?: string[];    // 1–N tags from IMPACT_TAGS (see §3.6)
  student_examples?: string[]; // Practical use-case strings
  created_at?: string;       // ISO timestamp (for user-submitted tools)
}
```

**Key design note:** A tool belongs to exactly **one category** but can appear in **multiple life domains**. This means in "domain" view mode, a single tool node may appear under several groups in the radial map.

### 3.2 Suggestion (user-submitted tool proposal)

```typescript
interface Suggestion {
  id: string;
  name: string;
  category: string;
  description: string;
  link?: string;
  tags?: string[];
  life_domains?: string[];
  impact_tags?: string[];
  submitter_email?: string;
  submitted_at: string;          // ISO timestamp
  status: 'pending' | 'accepted' | 'rejected' | 'needs_changes';
  reviewer_notes?: string;
  reviewed_at?: string;
}
```

### 3.3 Scenario (guided workflow)

```typescript
interface Scenario {
  id: string;           // e.g. 'assignment'
  name: string;         // e.g. 'Preparing for an assignment'
  description: string;  // One-line summary
  domains: string[];    // Related life domains
  tools: string[];      // Tool names (matched by name to Tool.name)
  workflow: string[];   // Ordered step-by-step instructions
}
```

**7 scenarios ship in the seed data:**
1. Preparing for an assignment
2. Managing group work
3. Planning a career move
4. Learning a new skill
5. Staying organised this semester
6. Creating content or media
7. Handling information overload

### 3.4 TimeSegment (Day in the Life)

```typescript
interface TimeSegment {
  id: string;           // e.g. 'morning'
  label: string;        // e.g. 'Morning'
  time: string;         // e.g. '7–9am'
  description: string;  // What the student does in this block
  domains: string[];    // Related life domains
  tools: string[];      // Tool names relevant to this time block
}
```

**6 time segments ship in the seed data:**
Morning (7–9am), Classes (9am–12pm), Study session (1–3pm), Group work (3–5pm), Personal time (5–8pm), Planning tomorrow (8–9pm).

### 3.5 Constants — Life Domains (9)

```
Learning and study
Research and academic work
Productivity and organisation
Communication and collaboration
Creativity and expression
Career and employability
Wellbeing and personal growth
Daily living and practical tasks
Digital skills and development
```

### 3.6 Constants — Impact Tags (6)

```
Saves time
Improves quality
Reduces stress
Supports creativity
Improves understanding
Automates routine work
```

### 3.7 Constants — Tool Categories (12)

```
Generative text tools
AI in-built browsers
Local AI on your computer
Generative image tools
Generative video tools
Text to speech summary tools
Translation tools
Audio, music, and voice generation
Coding and development assistants
Productivity and knowledge management
Presentation and slide generation
3D and design
Research mapping and evidence synthesis
Academic writing and review
```

### 3.8 Color Maps

Both domains and categories have assigned colors. Each entry has a `color` (hex, used for dark backgrounds) and a `light` variant (hex, used for light mode / highlights).

**Domain colors:**
| Domain | Color | Light |
|---|---|---|
| Learning and study | `#3b82f6` | `#dbeafe` |
| Research and academic work | `#0d9488` | `#ccfbf1` |
| Productivity and organisation | `#6366f1` | `#e0e7ff` |
| Communication and collaboration | `#f59e0b` | `#fef3c7` |
| Creativity and expression | `#f43f5e` | `#ffe4e6` |
| Career and employability | `#8b5cf6` | `#ede9fe` |
| Wellbeing and personal growth | `#10b981` | `#d1fae5` |
| Daily living and practical tasks | `#f97316` | `#ffedd5` |
| Digital skills and development | `#06b6d4` | `#cffafe` |

**Category colors:**
| Category | Color | Light |
|---|---|---|
| Generative text tools | `#3b82f6` | `#dbeafe` |
| AI in-built browsers | `#14b8a6` | `#ccfbf1` |
| Local AI on your computer | `#8b5cf6` | `#ede9fe` |
| Generative image tools | `#f43f5e` | `#ffe4e6` |
| Generative video tools | `#a855f7` | `#f3e8ff` |
| Text to speech summary tools | `#f59e0b` | `#fef3c7` |
| Translation tools | `#10b981` | `#d1fae5` |
| Audio, music, and voice generation | `#f97316` | `#ffedd5` |
| Coding and development assistants | `#06b6d4` | `#cffafe` |
| Productivity and knowledge management | `#6366f1` | `#e0e7ff` |
| Presentation and slide generation | `#84cc16` | `#ecfccb` |
| 3D and design | `#d946ef` | `#fae8ff` |
| Research mapping and evidence synthesis | `#0d9488` | `#ccfbf1` |
| Academic writing and review | `#2563eb` | `#dbeafe` |

### 3.9 Available Tags (legacy/optional)

```
writing, research, coding, images, video,
audio, productivity, presentations, 3d, translation
```

---

## 4. Dataset

The full dataset lives in `src/data/seedData.ts` (~660 lines). It is **entirely client-side** — no API calls, no database.

**To extract for another stack:** Copy the `SEED_TOOLS` array and serialize to JSON. Each tool object maps directly to the `Tool` interface above. The `SCENARIOS` and `DAY_TIMELINE` arrays can be extracted the same way.

The dataset currently contains **~55 tools** across 14 categories and 9 life domains.

---

## 5. Application State

All state is managed via a single React Context (`AppContext`). No server state, no persistence.

```typescript
interface AppState {
  tools: Tool[];                        // Full tool list (seed + accepted suggestions)
  suggestions: Suggestion[];            // User-submitted suggestions (in-memory only)
  viewMode: 'domains' | 'categories';   // How tools are grouped on the map
  explorationMode: 'browse' | 'scenario' | 'day-in-the-life';
  activeScenario: Scenario | null;      // Currently selected scenario
  activeTimeSegment: TimeSegment | null; // Currently selected time block
  selectedTool: Tool | null;            // Tool shown in detail panel
  activeImpactTags: string[];           // Active impact tag filters
}
```

**State actions:**
- `setViewMode` — toggles grouping between domains and categories
- `setExplorationMode` — switches between browse, scenario, and timeline modes
- `setActiveScenario` / `setActiveTimeSegment` — selects a scenario or time block
- `setSelectedTool` — opens tool detail panel
- `setActiveImpactTags` — filters tools by impact
- `addSuggestion` — adds a new suggestion (pending status)
- `updateSuggestion` — updates suggestion status/notes
- `acceptSuggestion` — converts suggestion to tool and adds to tool list

---

## 6. Views & Components

### 6.1 Page Layout

```
┌─────────────────────────────────────────┐
│  Header (search, toggles, actions)      │
├─────────────────────────────────────────┤
│  ┌──────────┐                           │
│  │ Controls │    Concept Map / List     │
│  │ Detail   │    (full viewport)        │
│  │ Scenario │                           │
│  └──────────┘              ┌──────────┐ │
│                            │  Legend   │ │
│                            └──────────┘ │
└─────────────────────────────────────────┘
```

### 6.2 Header

- **Search bar** — filters/highlights tools on the map or list
- **View mode toggle** — "Life Domains" vs "Tool Categories" (changes grouping)
- **List/Map toggle** — switches between concept map and flat list view
- **"Suggest a Tool" button** — opens the suggestion drawer
- **Admin link** — navigates to `/admin`

### 6.3 Concept Map (D3.js Radial Tree)

The core visualization. Built with D3's `d3.tree()` layout in radial (polar) coordinates.

**Structure:**
```
Root ("AI Tools")
├── Group 1 (domain or category name)
│   ├── Tool A
│   ├── Tool B
│   └── Tool C
├── Group 2
│   ├── Tool D
│   └── Tool E
└── ...
```

**Key behaviors:**
- **Collapsed by default** — group nodes start collapsed; clicking a group expands/collapses it
- **Radial layout** — nodes are positioned in a circle around the center root node
- **Color-coded** — each group uses its domain/category color for the connecting lines and node circles
- **Zoom & pan** — D3 zoom behavior with mouse wheel + drag; also zoom +/- buttons and reset
- **Hover tooltips** — hovering a tool node shows name + description in a floating tooltip
- **Click to select** — clicking a tool node sets `selectedTool`, opening the detail panel
- **Animated transitions** — node enter/exit/update uses D3 transitions (~500ms)

**Highlighting logic (critical):**
- **Search:** Matching tool nodes stay full opacity; non-matching nodes and their connections dim to ~0.15 opacity. Groups containing matches auto-expand.
- **Scenario/Timeline:** Only tools in the active scenario/segment stay highlighted; others dim. Relevant groups auto-expand, irrelevant groups auto-collapse.
- **Impact tags:** Tools matching ALL active impact tags stay highlighted; others dim. All groups auto-expand when filters are active.

**Connection line opacity formula:**
- Default: `0.35`
- Highlighted (search/scenario match): `0.8`
- Dimmed (no match): `0.08–0.15`

**Node sizing:**
- Root node: largest (~18px radius)
- Group nodes: medium (~14px radius)
- Tool nodes: small (~8px radius)
- Selected tool: slightly larger with a glow ring

### 6.4 List View

A flat, scrollable view of all tools grouped by category.

- Groups are sorted alphabetically by category name
- Tools within each group are sorted alphabetically by name
- Each tool shows: name, description, and a hover-to-reveal external link icon
- Staggered fade-in animation on mount (each item delayed by ~30ms)
- Transition from map: map fades out + scales to 95% while list slides up from 8px below, both over 700ms

### 6.5 Exploration Controls (left sidebar)

A panel with three mode tabs:

1. **Browse** — default; shows impact tag filter chips. Clicking a tag toggles it; active tags highlight matching tools on the map.
2. **Scenarios** — shows a list of 7 scenario cards. Clicking one activates it, highlighting its tools and showing the workflow panel.
3. **Day in the Life** — shows 6 time segment buttons. Clicking one highlights the tools for that time block.

### 6.6 Scenario Panel

Appears below exploration controls when a scenario is active. Shows:
- Scenario name and description
- Step-by-step workflow instructions (numbered list)
- Each step references specific tools
- Close button to deactivate

### 6.7 Tool Detail Panel

Appears when a tool is selected (via map click or list click). Shows:
- Tool name and category badge
- Description
- Life domains (colored badges)
- Impact tags (colored badges)
- Student examples (bulleted list)
- External link button
- Close button

### 6.8 Legend

Toggleable panel (bottom-right corner) showing the color key for whichever view mode is active (domains or categories). Collapsed by default.

### 6.9 Suggest Tool Drawer

A slide-up drawer with a 3-step form wizard:

1. **Step 1 — Basics:** Tool name, category (dropdown from existing categories), website URL
2. **Step 2 — Details:** Description, life domains (multi-select), impact tags (multi-select), submitter email (optional)
3. **Step 3 — Submit:** Review and confirm

On successful submission:
- Confetti animation (canvas-confetti)
- Toast notification
- Suggestion added to in-memory list with `pending` status

### 6.10 Admin Page (`/admin`)

A table view of all suggestions with:
- Columns: name, category, status, submitted date
- Actions per row: Accept, Reject, Needs Changes
- On accept: option to override life domains before converting to a tool
- On accept: suggestion becomes a tool in the main tool list
- Status filtering

---

## 7. Interaction Patterns

| Interaction | Behavior |
|---|---|
| **Search** | Highlights matching tools (by name/description), dims non-matches, auto-expands relevant groups |
| **Click tool node** | Opens detail panel, adds selection ring to node |
| **Click group node** | Toggles expand/collapse of that group's children |
| **Toggle view mode** | Rebuilds the tree with new grouping (domains ↔ categories), re-collapses all groups |
| **Select scenario** | Expands relevant groups, highlights scenario tools, shows workflow panel |
| **Select time segment** | Expands relevant groups, highlights time-block tools |
| **Toggle impact tags** | Expands all groups, highlights tools matching ALL selected tags |
| **Zoom +/-** | D3 zoom transform (scale) |
| **Pan** | D3 zoom transform (translate) via mouse drag |
| **Reset zoom** | Returns to default transform |
| **Switch to list view** | 700ms crossfade animation; hides all map controls |
| **Suggest a tool** | Opens 3-step drawer wizard |

---

## 8. Visual Design

### Theme
- **Dark mode by default** — deep navy/charcoal background (`hsl(222, 25%, 8%)`)
- **"Cosmic" background effect** — CSS pseudo-elements creating star-like dots and nebula gradients with subtle animations (twinkling stars at 6s interval, nebula shift at 20s)
- **Glassmorphism panels** — semi-transparent card backgrounds (`bg-card/90`) with `backdrop-blur-md`

### Typography
- System font stack via Tailwind defaults
- Clean hierarchy: larger bold headers, smaller muted descriptions

### Colors
- Domain/category colors used consistently across map nodes, badges, legend, and connection lines
- Impact tag badges use the accent color scheme
- UI chrome uses the Tailwind design token system (`--background`, `--foreground`, `--card`, `--primary`, `--accent`, etc.)

### Animations
- Map node transitions: 500ms ease-in-out
- List view crossfade: 700ms ease-in-out
- List item stagger: 30ms per item
- Cosmic background: continuous CSS keyframe animations
- Confetti: burst on suggestion submit

---

## 9. Key Technical Decisions

### Why D3.js for the map?
D3's `d3.tree()` layout provides a radial tree structure natively. The radial projection (`x` → angle, `y` → radius) creates an organic, explorable layout. D3's zoom behavior handles pan/zoom. SVG allows precise styling of nodes and connections.

### Why client-side only?
The dataset is small (~55 tools) and changes infrequently. Eliminating a backend simplifies deployment and makes the tool instantly usable. User suggestions are stored in-memory (lost on refresh) — a production version would add persistence.

### How tool-to-group mapping works
In **category mode**: each tool belongs to exactly one category → simple 1:1 grouping.
In **domain mode**: each tool has 1–N life domains → the tool appears as a child node under **each** of its domains. This means the same tool can appear multiple times in the tree. The D3 hierarchy builder iterates domains and creates a child entry per domain.

### How highlighting/dimming works
A `highlightedTools` set is computed from the current search query, active scenario, active time segment, and active impact tags. Nodes not in this set get reduced opacity. Connection lines inherit opacity from their child node. This creates a "spotlight" effect.

### How the tree rebuilds on state change
When `viewMode`, `tools`, or `collapsed` state changes, the D3 hierarchy is rebuilt from scratch. The tree layout is recalculated, and D3's enter/update/exit pattern handles animated transitions for added/removed/moved nodes.

---

## 10. Recommended Approach for Recreation

### Step 1: Extract the data
Export `SEED_TOOLS`, `SCENARIOS`, `DAY_TIMELINE`, and all constants (domains, categories, impact tags, color maps) as JSON files. These are the foundation.

### Step 2: Implement the data model
Define your Tool, Scenario, and TimeSegment types. Set up the state management (view mode, exploration mode, selected items, active filters).

### Step 3: Build the grouping logic
Write a function that takes a list of tools and a view mode, and returns groups:
- Categories mode: `Record<category, Tool[]>`
- Domains mode: `Record<domain, Tool[]>` (tools appear in multiple groups)

### Step 4: Build the visualization
Choose your visualization approach:
- **D3.js** — closest to the MVP; use `d3.tree()` with radial projection
- **vis.js / Cytoscape.js** — network graph libraries with built-in layouts
- **React Flow** — if you want a React-native node graph
- **Canvas/WebGL** — for very large datasets

Key features to implement:
1. Radial/tree layout with collapsible groups
2. Color-coded nodes and connections
3. Zoom + pan
4. Hover tooltips
5. Click-to-select with detail panel

### Step 5: Build the filtering/highlighting
Implement the spotlight logic:
1. Compute a `Set<toolName>` of highlighted tools based on search + scenario + timeline + impact tags
2. Apply full opacity to matching nodes, reduced opacity to others
3. Auto-expand/collapse groups based on which contain matches

### Step 6: Build supporting features
- Search bar with debounced input
- List view (simpler alternative to the map)
- Scenario panel with workflow steps
- Timeline mode with time segments
- Suggest-a-tool form
- Admin review page

### Step 7: Style it
The "cosmic" dark theme is a key part of the identity but can be adapted. The critical visual elements are:
- Consistent color-coding between map, badges, and legend
- Glassmorphism panels for overlaid controls
- Smooth transitions between states

---

## 11. File Structure Reference

```
src/
├── data/
│   └── seedData.ts          # All data: tools, scenarios, timeline, constants, color maps
├── context/
│   └── AppContext.tsx        # Global state provider
├── pages/
│   ├── Index.tsx             # Main page layout (map + controls)
│   └── Admin.tsx             # Suggestion review page
├── components/
│   ├── ConceptMap.tsx        # D3 radial tree visualization (~550 lines)
│   ├── ToolListView.tsx      # Flat list view
│   ├── Header.tsx            # Top bar with search, toggles, actions
│   ├── ExplorationControls.tsx # Browse/Scenarios/Timeline mode switcher
│   ├── ScenarioPanel.tsx     # Scenario workflow display
│   ├── ToolDetailPanel.tsx   # Selected tool info panel
│   ├── Legend.tsx            # Color key toggle
│   ├── SuggestToolDrawer.tsx # 3-step suggestion form
│   ├── SearchBar.tsx         # Search input component
│   └── NavLink.tsx           # Navigation link component
└── index.css                 # Theme tokens + cosmic background CSS
```

---

## 12. Quick-Start Checklist

- [ ] Extract `seedData.ts` as JSON (tools, scenarios, timeline, colors)
- [ ] Set up state management (view mode, exploration mode, filters, selections)
- [ ] Build the grouping function (category mode vs domain mode)
- [ ] Implement the radial/tree visualization with collapsible groups
- [ ] Add search with highlight/dim logic
- [ ] Add scenario mode with workflow panel
- [ ] Add timeline mode with time segments
- [ ] Add impact tag filtering
- [ ] Build the list view as an alternative to the map
- [ ] Add the suggest-a-tool form
- [ ] Add the admin review page
- [ ] Apply the dark theme with color-coded elements
- [ ] Add transitions and animations
