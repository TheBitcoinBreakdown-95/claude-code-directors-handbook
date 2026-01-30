# Project: Claude Code Director's Handbook

## What This Is

A personal reference handbook consolidating everything learned across Modules 1-8 of the "Claude Code for Non-Programmers: A 20-Hour Curriculum." This is Giovanni's operations manual for technical direction - the first thing opened when starting any new project.

**Purpose:** Tie a bow around the entire learning journey by creating a practical, reusable tool instead of toy apps.

## Technical Context

- **Built with:** HTML, CSS, JavaScript (vanilla - no frameworks)
- **Architecture:** Multi-page web application with shared navigation
- **Data Storage:** JSON files for prompts, workflows, errors, templates
- **State Management:** localStorage for user preferences (checklist states, recently visited)
- **Responsive:** Works on desktop, tablet, and mobile

### Main Folders
- `pages/` - Individual section pages (mindset, workflows, troubleshooting, etc.)
- `assets/css/` - Stylesheets (global, navigation, components, page-specific)
- `assets/js/` - JavaScript modules (navigation, search, copy buttons, routing)
- `assets/data/` - JSON data files (prompts, workflows, errors, templates, examples)
- `assets/images/` - Visual aids (decision trees, module integration diagram, icons)
- `docs/` - Development log, content sources, quick reference cards

### Key Files
- `index.html` - Home page with smart routing ("What are you trying to do?")
- `assets/css/global.css` - CSS variables, typography, layout system
- `assets/js/shared-nav.js` - Navigation component used on all pages
- `assets/data/prompts.json` - Searchable prompt library by scenario
- `capstone-plan.md` - Complete development plan (in parent directory)

## Content Sources

All content is derived from:
- **Module Reflections** (notes/module-1-reflection.md through module-8-reflection.md)
- **Curriculum Materials** (notes/README.md - complete text for all 9 modules)
- **Real Projects**: Personal homepage, quote randomizer, BTC chart, photo renamer, countdown timer
- **Documentation Patterns**: WORKFLOW.md, PROJECT-MAP.md from learning journal

## Preferences

### Design & Style
- **Color Scheme:** Black/gold/emerald (consistent with personal homepage)
- **Tone:** Professional but approachable - director language, not programmer jargon
- **Layout:** Scannable with cards, accordions, and clear hierarchy
- **Typography:** High readability with proper spacing and contrast

### Content Approach
- **Director Language:** Commands phrased as plain-language instructions, not technical syntax
- **Real Examples:** Use actual code snippets and scenarios from completed projects
- **Task-Oriented:** Organize by what user is trying to accomplish, not by topic alone
- **Visual Learning:** Include decision trees, flowcharts, and diagrams where helpful

### Interactive Features
- **Search/Filter:** Users should find content quickly across all pages
- **Copy Buttons:** Every prompt, command, and template should be one-click copyable
- **Checklists:** Interactive checkboxes with state persistence
- **Smart Navigation:** Contextual next-step suggestions based on current page

## Structure

### Section Organization (9 Sections Total)

**Section 1 (Home):** Smart routing based on user intent
**Section 2 (Mindset):** Core mental models + best practices for talking to Claude
**Section 3 (Foundations):** Folder structures + documentation patterns + README linking
**Section 4 (Communication):** WHAT-WHY-CONSTRAINTS + specificity techniques + prompt library
**Section 5 (Workflows):** Project kickoff + feature/bug/refactor workflows + **version control integrated here** + documentation linking
**Section 6 (Troubleshooting):** Error reading + problem types + recovery strategies
**Section 7 (Project Types):** Recognize websites, web apps, automation scripts
**Section 8 (Reference):** Module reflections + project examples + templates
**Section 9 (Resources):** Ongoing learning + practice recommendations

### Navigation Flow
- Home page asks: "What are you trying to do?" → Routes to appropriate section
- Each page has breadcrumbs showing location
- Each page has contextual "next steps" buttons
- Shared navigation bar appears on all pages
- Global search accessible from anywhere

## Development Strategy

**Progressive Enhancement:**
1. Built as single-page first (Phases 1-5)
2. Converted to multi-page (Phase 6)
3. Added multi-page enhancements (Phases 7-9)
4. Single-page version saved as backup in `temp/`

**Branch Strategy:**
- `workflows-content` - For large content sections
- `prompt-library` - For interactive features with JavaScript
- `multi-page-conversion` - For architectural change

**Result:** Always had a working version; built incrementally with safety nets.

## Future Updates

### Adding New Prompts
1. Edit `assets/data/prompts.json`
2. Add to appropriate category (starting-features, understanding-code, making-changes, etc.)
3. Follow existing JSON structure
4. Prompt will automatically appear in library with search/copy functionality

### Adding New Workflows
1. Edit `assets/data/workflows.json`
2. Add workflow steps following existing pattern
3. Consider adding visual decision tree in `assets/images/decision-trees/`

### Adding New Section/Page
1. Create new HTML file in `pages/[section-name].html`
2. Copy structure from existing page (include nav, breadcrumbs, footer)
3. Update `assets/js/shared-nav.js` to include new page in navigation
4. Update `assets/js/routing.js` if adding smart routing from home
5. Add contextual next-step buttons to relevant pages
6. Update README.md "What's Inside" section

### Updating Content
- Most content is in HTML - edit pages directly
- Data-driven content is in JSON - easier to update without touching HTML/JS
- Keep black/gold/emerald color scheme (CSS variables in `global.css`)
- Maintain director language (plain instructions, not code)

## Current Status

- **Working on:** Complete and production-ready (v1.0)
- **Completed:** All 9 phases of development
- **Next steps:** Use in real projects, add new prompts/workflows as discovered, consider PDF generation for quick reference cards

## Notes for Claude

### When Updating This Handbook
- Maintain consistent voice (director, not programmer)
- Use real examples from actual projects when possible
- Keep navigation simple and intuitive
- Test interactive features (search, copy, checklists) after changes
- Update version in CHANGELOG.md

### When Referenced in Other Projects
- This handbook is THE reference for how Giovanni wants to work with Claude Code
- WHAT-WHY-CONSTRAINTS framework is preferred for all feature specifications
- Branch workflow is preferred for complex features (see Section 5.6)
- Documentation patterns (CLAUDE.md, WORKFLOW.md, README linking) should follow Section 5.8

### Context Anchoring
- This handbook contains distilled learnings from 18 hours of curriculum (Modules 1-8)
- Module 9 (this capstone) brings total to 20 hours
- All frameworks and workflows here have been tested in real projects
- Prompt library contains actually-used prompts, not theoretical ones

---

*This handbook represents the culmination of a complete learning journey from non-technical beginner to confident technical director.*
