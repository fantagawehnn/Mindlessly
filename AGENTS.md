# Repository instructions — Mindlessly

Before making any UI, styling, layout, navigation, or visual-component changes:

1. Read `DESIGN_GUIDE.md` and `DESIGN_SYSTEM.md` in full. These are the authoritative current design references.
2. Use `design idea/mindlessly_design_evolution_2_0_25_feed_karten_lernstudio_studio_profil (2).html` only as a historical structural/layout reference. If its colors, typography, surfaces, or visual treatments conflict with the current guide/system, follow the current guide/system.
3. Inspect the current implementation before changing it. Prototypes are design references, not permission to replace existing app behavior.
4. Apply the same global design variant, semantic color tokens, typography, spacing, surfaces, and interaction language across Start, Entdecken, Lernen, Bibliothek, Profil, and shared navigation.
5. Start is a continuous personal mixed feed with natural content-height cards; no full-screen snapping. Mix relevant contributions from knowledge, study, Czech and saved library content so learning feels incidental, not like a separate lesson.
6. Preserve all existing features, learning logic, local data, user settings, and navigation unless the user explicitly requests a functional change.
7. Run `npm test` and visually check affected screens on mobile and desktop where possible. Clearly report any checks that could not be performed.

Do not create a new design system or local one-off styling without updating `DESIGN_GUIDE.md` and `DESIGN_SYSTEM.md` first.

