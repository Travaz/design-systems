# Motion

**Classes:** `[data-ap-reveal]` (+ `--ap-i` for the order), `ap-rise`, `ap-cell-in`, `ap-cell-open`, `ap-cell`; script `apis-motion.js` (`Apis.motion.reveal()`, `Apis.motion.toggleTheme(button)`)

Purpose: give a page orientation and rhythm with a few recognisable movements, always the same ones, without ever getting in the way of reading.

**Patterns**
- **Reveal** (`data-ap-reveal`): blocks rise by `motion-rise` (16px) when they reach the screen, in `duration-reveal` with `ease-standard`. Siblings follow in sequence at `duration-stagger` steps, at most 5 steps.
- **Rise** (`ap-rise` + `style="--ap-i: n"`): the entrance on load, only in the hero. Rises by `motion-rise-hero` (24px) on `ease-emphasis`.
- **Cell-in** (`ap-cell-in`): the honeycomb cells that assemble around the portrait. Only in the hero.
- **Cell-open** (`ap-cell-open` on an `ap-cell`): the portrait opening like a cell, in `duration-moment`. Once per site.
- **Theme reveal**: the theme change expands in a circle from the button in `duration-theme` (`Apis.motion.toggleTheme(this)`). The circle is scoped to `ap-theme-switching`, so page transitions keep their own animation.

**Rules**
- Only one orchestrated moment per page (the hero entrance). Everything else is a discreet reveal.
- Content is visible even without JavaScript: the script adds `.ap-motion` to `<html>` and only then do elements start hidden.
- With `prefers-reduced-motion` the script activates nothing and the token durations go to zero; it follows the setting if it changes while the page is open.
- Hover and press stay in `duration-fast`; menu and dialog openings in `duration-slow`.

- With Motion (motion.dev) in React or plain JavaScript, use the presets in `apis-motion-presets.js`: see the brand book, "With Motion (motion.dev)".
- Recipes for whole pages (hero, page transitions, scroll progress, overlays) are in the skill's motion guide, `references/motion/recipes.md`.

- Don't: animate long text word by word, parallax on scroll, looping movement near text (the ticker stops on mouse hover).
