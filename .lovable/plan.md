

# Plan: Create SCOPING.md Technical Specification

## What
Create a `SCOPING.md` file at the project root containing a complete technical specification that a developer can use to recreate this interactive AI tools explorer in any tech stack.

## Document Structure

The file will cover:

1. **Project Overview** -- Purpose, target audience (students), live demo link
2. **Architecture Overview** -- SPA with client-side state, no backend/database
3. **Data Model** -- All TypeScript interfaces (`Tool`, `Suggestion`, `Scenario`, `TimeSegment`) with field descriptions, plus all constant enums (`LIFE_DOMAINS`, `IMPACT_TAGS`, `AVAILABLE_TAGS`, color maps)
4. **Dataset** -- Description of the ~50+ seed tools in `seedData.ts`, noting it's entirely client-side and can be exported as JSON
5. **Application State** -- `AppContext` shape: `viewMode`, `explorationMode`, `activeScenario`, `activeTimeSegment`, `selectedTool`, `activeImpactTags`, suggestions list
6. **Views & Components**
   - **Header**: Search bar, view mode toggle (Life Domains / Tool Categories), list/map toggle, suggest tool button, admin link
   - **Concept Map (D3.js)**: Radial tree visualization with zoom/pan, expandable/collapsible group nodes, tool nodes with hover tooltips, color-coded by domain or category, connection lines with dynamic opacity based on filters
   - **List View**: Alphabetical tool list grouped by category, with external links, animated transition from map
   - **Exploration Controls**: Browse / Scenarios / Timeline mode switcher, impact tag filters
   - **Scenario Panel**: Guided workflows with step-by-step instructions and highlighted tools
   - **Tool Detail Panel**: Selected tool info with domains, impact tags, student examples, external link
   - **Legend**: Toggleable color key (bottom-right)
   - **Suggest Tool Drawer**: 3-step form wizard (Basics, Details, Submit) with confetti on success
   - **Admin Page**: Suggestion review table with accept/reject/needs-changes workflow, domain override picker
7. **Interaction Patterns**
   - Search highlights matching nodes on map, dims others
   - Clicking a tool node opens the detail panel
   - Scenario/Timeline modes highlight relevant tools and show workflow steps
   - Impact tags filter tools across all views
   - Map supports D3 zoom/pan with button controls
   - Smooth animated transitions between map and list views (700ms)
8. **Visual Design** -- Dark theme ("cosmic" background), glassmorphism panels (`bg-card/90 backdrop-blur-md`), domain/category color system, staggered list animations
9. **Key Technical Decisions** -- Why D3 (radial layout), why client-side only, how groups are built (tools can appear in multiple domains), how connection line opacity works
10. **Recommended Approach for Recreation** -- Extract `seedData.ts` as JSON, implement the data model first, build the visualization layer in preferred framework, replicate the filtering/highlighting logic

## Implementation
Single file creation: `SCOPING.md` (~300-400 lines of markdown). All content derived from the codebase files already reviewed.

