# Mindlessly — Social Knowledge Design System

**Status:** Gemeinsame UI-Grundlagen und Design-Tokens. Für die verbindliche aktuelle visuelle Gestaltung gilt `DESIGN_GUIDE.md` Version 3. Bei Abweichungen zwischen diesem Dokument und dem Design Guide hat der Design Guide Vorrang. Lernprojekt-Inhalte und Lernabläufe sind zusätzlich in `docs/LEARNING_PROJECT_SPEC.md` geregelt.

## Design direction
A social-first knowledge experience: the effortless rhythm of a personal content feed combined with the visual explanation quality of Imprint. It should feel like a modern social app for curiosity and learning, not like a magazine website or a conventional flashcard app.

## Brand palette
- Cream canvas: `#F2EEE6`
- Warm sand: `#E5DDD2`
- Espresso ink: `#382F2C`
- Violet (primary accent): `#8264AD`
- Crimson (secondary accent): `#BE5264`
- Blue (supporting accent): `#5888B0`

Neutral surfaces dominate. Violet, crimson and blue are used for focused labels, diagrams, illustrations, progress and interaction states. Avoid automatically assigning bright full-card backgrounds by card position. Images and meaningful visual explanations may use a broader range of colors.

## Dark mode
- Canvas: `#211E20`
- Surface: `#2B2627`
- Raised surface: `#383132`
- Text: `#F2EEE6`
- Muted text: `#B9AAA0`
- Adapted violet, crimson and blue accents with accessible contrast.

## Typography
- Manrope for headings, navigation and interface in the general app UI; DM Sans for body copy and longer reading, unless a section-specific rule in `DESIGN_GUIDE.md` defines otherwise.
- The Start feed's Young Serif and Instrument Sans typography is a documented section-specific exception in `DESIGN_GUIDE.md`.
- System and locally available fallbacks for offline use.
- Use scale, weight and spacing to create hierarchy.

## Content patterns
- Social feed rhythm with variable post formats and natural vertical flow.
- Visual micro-lessons: one clear idea per section, supported by diagrams, comparisons, timelines, annotated imagery or illustrations.
- In course explanations, source-based model diagrams appear inline at the relevant point in the explanation, with a concise caption and source attribution. Recreated diagrams must preserve the model's relationships and terminology and remain readable on mobile; course graphics are cached for offline use.
- Inline recall prompts and quizzes that belong to the content flow.
- Photo/video stories and compact article/book previews where appropriate.
- Neutral card surfaces; visual richness comes from content, not arbitrary pastel card fills.

## Navigation and page roles
- Start: continuous personal mixed feed drawing from knowledge, study, Czech, saved library content and relevant inspiration. Content-height posts flow naturally; due tasks are varied and unobtrusively interspersed, without full-screen snapping or a fixed cadence.
- Entdecken: immersive social-first vertical knowledge feed.
- Lernen: adaptive learning feed plus clearly accessible study and language workspaces.
- Bibliothek: searchable, visual saved-content archive.
- Profil: calm progress and settings overview.
- Profile uses a centered, single-column content area (maximum 900 px) with natural-height sections; generic full-height feed section styles must not affect its internal cards.
- Profile grids use shrink-safe `minmax(0,1fr)` tracks and `min-width:0` on nested content. Long labels wrap instead of widening the viewport.
- On narrow screens, activity summaries and settings stack vertically; no horizontal scrolling is introduced.

## Interaction
- Preserve existing navigation, local-first data, offline behavior, imports, exports and learning workflows.
- Save and like actions remain available; no comments, public profiles or follower mechanics.
- Mobile-first, responsive desktop expansion, reduced-motion support and visible focus states.


## Start Feed — Today discovered (binding specification, 2026-12-30)

The Start screen is a dedicated, single-column, vertically scrolling feed headed only by **Heute entdeckt**. It replaces the former overview/dashboard. Keep the existing app navigation. Use a centered feed with `max-width: 640px` on desktop, 20px top and 16px side page padding, 12px vertical card gaps, 22px card radius, 18px card padding and 8px internal gaps. Cards use natural content height only: no fixed/minimum heights and no full-screen panels. A pair of short cards may share a row, with a 10px gap; otherwise use one column.

### Start tokens
| Token | Light | Purpose |
| --- | --- | --- |
| `--start-bg` | `#eef2ee` | Page background |
| `--start-ink` | `#172b3a` | Text and dark quiz |
| `--start-white` | `#ffffff` | Image/media cards |
| `--start-lavender` | `#b8a7f5` | Graphics |
| `--start-lime` | `#c8e879` | Reveal cards |
| `--start-sky` | `#8dc9ed` | Numeric facts/fact cards |
| `--start-coral` | `#ff735f` | Czech word quiz |
| `--start-butter` | `#f4d77c` | Audio |

Color is determined by semantic card type, never by order or random assignment. Colored cards use `--start-ink`; the dark quiz uses white. No shadows, gradients or visible borders. Start typography: Young Serif 26px heading, 21px card title (19px for media), 36px large number; Instrument Sans 15px body at 1.4 line height. Both local font assets already exist in `lib/`.

Dark mode uses `#0f1c27` page background and `#1b2d3b` media cards with light text. Semantic colored cards retain their specified colors and dark quiz remains dark.

### Card semantics
- Graphic: existing knowledge cards with numeric, bar or comparison visualizations.
- Image/media: saved books and articles only when a real cover/image exists; tap opens summary and source.
- Fact: existing knowledge cards; tap opens full content. Missing media/graphics always falls back to a fact card, never a placeholder.
- Reveal: due Study card; reveal answer inline, then `Nochmal` or `Gewusst`.
- Language quiz: existing Czech vocabulary, answered inline.
- Knowledge quiz: existing `quiz()` question for a read knowledge card, dark surface.
- Audio: only existing read-aloud or a real audio file; start/stop in detail view.
- Video: only a real video asset; player in detail view.

Insert a question after two or three content cards when a real app question is available. Avoid consecutive questions or identical adjacent card types whenever enough different items exist. Due reviews come first; items rated `Nochmal` may return after becoming due. The entire feed card is tappable. No feed action buttons other than answer/reveal/rating controls. Save, share, like and read-aloud controls remain in the detail view. Detail view has Back, preserves scroll position and supports browser back. Czech word tokens remain independently tappable and open only their definition. Interactive targets are at least 44px and keyboard accessible.

The feed uses existing app content and existing state/learning logic only. Do not copy example copy, numbers or drawings from a prototype. Do not add a backend, database or API. Preserve all existing data and offline behavior. Update `DESIGN_GUIDE.md` whenever this system changes.

## Learning overview
- The Lernen landing page is the complete study overview. Studium is the dominant focus; Czech is a compact secondary language-course entry for occasional practice.
- Keep a single-column, content-first feed with a maximum width of 640 px and natural card heights. Do not turn the page into a dashboard tile grid.
- Order: prominent study area with the next exam/assignment, one focused due-study review action, compact learning-project previews, upcoming assignments, then a visually secondary Czech entry.
- Do not repeat the study workspace as a second planning card. Study planning, exam preparation, projects and assignments belong to the same overview.
- Each learning project opens its own dedicated project page. Overview previews use only existing project records and actual learning data.
- Prioritize exam readiness and durable knowledge: active recall, due spaced repetitions, weak topics and upcoming exams guide the next learning action.
- Never invent aggregate progress, XP, streaks or knowledge scores. Display aggregate measures only when they are meaningfully derived from existing records.
- Preserve the existing learning engine, projects, Spaced Repetition, imports, assignments, learner state, offline behavior and navigation.

## Library visual pattern
The Library is a personal visual knowledge archive, not a file manager or metrics dashboard. It shares the same global visual variant used by Start and Lernen: `#eef2ee` canvas, `#172b3a` ink, white neutral cards, semantic lavender/lime/sky/coral/butter accents, Young Serif editorial headings and Instrument Sans UI/body. Use a responsive two-column masonry layout on phones and controlled additional columns on wider screens. Cards use natural content height, 22 px radius, 18 px padding and 12 px gaps; avoid shadows and visible borders. Keep the title, concise description and search immediately accessible. Use compact filters for all items, genuinely timestamped recent items, collections and content types. Collections are many-to-many assignments to existing saved entries, never duplicated content. Feed cards, books, articles and knowledge impulses share one archive. Preserve existing save, edit, delete, notes, tags, source links and offline/local persistence. Do not invent dates for legacy entries; timestamp only future save actions.

## Intelligent mixed-feed taxonomy and scheduling

The Start feed mixes seven content categories in one continuous stream: Knowledge & Education; Books & Literature; Audio & Podcasts; Video & Visual Media; Learning & Review; Thinking, Everyday Life & Inspiration; and Personal Content & Library. Each item has one primary category and a concrete content type, with optional format, topic, source, estimated duration, and interaction metadata. Existing records are classified at render time; the existing user data schema and learning progress are not rewritten.

The feed scheduler scores available items using due/overdue review urgency, category and format repetition, passive/active interaction balance, and whether an item has already appeared in the current session. Due reviews have high priority, but after the first urgent review they are interleaved with other content whenever alternatives exist. No fixed cadence is required. Existing media are rendered only when real media metadata/files exist; never fabricate a player, cover, image, or source.

At least five clearly labelled, non-persistent test posts per category are available to validate feed formats. They are never saved to the learner's Library, review history, reading state, or other personal data.


## Czech language-learning center
The Czech workspace is a complete, self-contained language-learning center within Lernen, separate from Studium. Its overview brings together the learner's actual CEFR placement, next incomplete lesson, due spaced repetitions, vocabulary, grammar, free practice, the A1–C1 course path and skill progress. The next action is derived from existing learner data; without placement, the placement test is the primary entry. Do not invent streaks, XP, daily goals, activity metrics or learning progress. All existing lesson content, vocabulary records, assessment answers, repetition scheduling, offline persistence and navigation remain unchanged. Subpages use the shared neutral Mindlessly surfaces, Manrope/DM Sans typography and restrained violet/crimson/blue accents.


## Individual learning project view

A project page is a compact learning workspace, not a long analytics dashboard. Show the project title, optional exam date, one evidence-based progress indicator and due review count. Put one primary continue-learning action directly below it, followed by three compact primary actions: quiz, weak areas and exam simulation. Keep other learning methods available in a collapsed section.

The central content is a concise accordion list of canonical course topics. Opening a topic reveals only its associated lessons and real learning progress. Use the learning set's topic IDs to group lessons; lesson section headings are not separate topics. Avoid duplicate lesson lists.

Preserve detailed analysis, syllabus coverage, summaries, exams, uploads, card editing, drafts and project deletion, but place secondary management and analysis in clearly named collapsed sections. Do not show XP, levels, daily targets or streaks. Keep the page single-column, mobile-first, neutral-surfaced, accessible, responsive and consistent in light and dark themes.


## Adaptive Successive Relearning

The study scheduler prioritizes overdue reviews and repeated errors, then introduces new cards in the supplied topic order. Explicit prerequisite relationships are respected; no dependencies are invented. Learners establish a first successful active recall in a topic before new topics are introduced, then practice interleaves across established topics. A first incorrect answer is re-asked after four other cards; a repeated error is scheduled for the next day. Correct-but-difficult answers return after one day, good recall after three days, and confident recall uses 7/14/30/45-day intervals. Topic mastery is derived from existing card attempts: “Gesichert” requires successful active recall on at least two different days and a successful mixed-topic recall. The Start feed and project sessions share this ordering. Existing card IDs, review history and stored per-card state are preserved.
