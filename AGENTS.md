# Repository instructions — Mindlessly

Before making any UI, styling, layout, navigation, or visual-component changes:

1. Read `DESIGN_GUIDE.md` and `DESIGN_SYSTEM.md` in full before UI work. `DESIGN_GUIDE.md` is the authoritative current visual reference; if it conflicts with `DESIGN_SYSTEM.md`, the Design Guide wins.
2. Before changing learning-project content, workflows, import formats or learning methodology, read `docs/LEARNING_PROJECT_SPEC.md`, `docs/LEARNSET_FORMAT_V1.md` and the relevant implementation.
3. Use `design idea/mindlessly_design_evolution_2_0_25_feed_karten_lernstudio_studio_profil (2).html` only as a historical structural/layout reference. If its colors, typography, surfaces, or visual treatments conflict with the current guide/system, follow the current guide/system.
4. Inspect the current implementation before changing it. Prototypes are design references, not permission to replace existing app behavior.
5. Apply the same global design variant, semantic color tokens, typography, spacing, surfaces, and interaction language across Start, Entdecken, Lernen, Bibliothek, Profil, and shared navigation.
6. Start is a continuous personal mixed feed with natural content-height cards; no full-screen snapping. Mix relevant contributions from knowledge, study, Czech and saved library content so learning feels incidental, not like a separate lesson.
7. Preserve all existing features, learning logic, local data, user settings, and navigation unless the user explicitly requests a functional change.
8. Run `npm test` and visually check affected screens on mobile and desktop where possible. Clearly report any checks that could not be performed.

Do not create a new design system or local one-off styling without updating `DESIGN_GUIDE.md` and `DESIGN_SYSTEM.md` first.

