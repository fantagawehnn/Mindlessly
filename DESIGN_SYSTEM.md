# Mindlessly — Social Knowledge Design System v2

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
- Manrope for headings, navigation and interface.
- DM Sans for body copy and longer reading.
- System and locally available fallbacks for offline use.
- No app-wide display serif. Use scale, weight and spacing to create hierarchy.

## Content patterns
- Social feed rhythm with variable post formats and natural vertical flow.
- Visual micro-lessons: one clear idea per section, supported by diagrams, comparisons, timelines, annotated imagery or illustrations.
- Inline recall prompts and quizzes that belong to the content flow.
- Photo/video stories and compact article/book previews where appropriate.
- Neutral card surfaces; visual richness comes from content, not arbitrary pastel card fills.

## Navigation and page roles
- Start: continuous personal mixed feed drawing from knowledge, study, Czech, saved library content and relevant inspiration. Content-height posts flow naturally; due tasks are varied and unobtrusively interspersed, without full-screen snapping or a fixed cadence.
- Entdecken: immersive social-first vertical knowledge feed.
- Lernen: adaptive learning feed plus clearly accessible study and language workspaces.
- Bibliothek: searchable, visual saved-content archive.
- Profil: calm progress and settings overview.

## Interaction
- Preserve existing navigation, local-first data, offline behavior, imports, exports and learning workflows.
- Save and like actions remain available; no comments, public profiles or follower mechanics.
- Mobile-first, responsive desktop expansion, reduced-motion support and visible focus states.


## Learning overview
- Keep the Lernen landing view as a single-column, content-first feed with a maximum width of 640 px.
- Surface upcoming exams and assignment deadlines from existing study records, followed by due study/Czech reviews and compact project progress.
- Provide quick actions to create an exam project and add an assignment without introducing a second data store.
- Studium remains an integrated workspace within Lernen; Czech remains a distinct language-course subpage.
- Use neutral surfaces and restrained violet/crimson/blue accents. Preserve the shared Manrope/DM Sans typography, mobile-first spacing, accessible controls and reduced-motion behavior.


## Approved Start and Learning feed surface
The approved Start feed visual specification also governs the Lernen overview. This scoped palette and typography apply to Start and Lernen only; other app areas retain their existing shared design tokens until separately redesigned:
- Canvas `#eef2ee`; ink `#172b3a`; white `#ffffff`; lavender `#b8a7f5`; lime `#c8e879`; sky `#8dc9ed`; coral `#ff735f`; butter `#f4d77c`.
- Young Serif for editorial headings and Instrument Sans for interface/body text.
- 26 px page heading, 21 px card titles, 36 px key numbers, 15 px body text at 1.4 line height.
- 20 px top / 16 px horizontal page spacing; 12 px between cards; 22 px card radius; 18 px card padding; 8 px internal rhythm.
- Single centered column, max-width 640 px, natural content height; no fixed/minimum card heights, shadows or visible borders.
- Neutral white cards dominate. Accent colors are semantic by content type, never randomly assigned.
- Dark surface proposal: canvas `#0f1c27`, cards `#1b2d3b`, light text, accents unchanged.
