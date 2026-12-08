# Motion guide: recipes

Complete patterns to adapt, each with when to use it, the code, what happens with reduced motion and the usual mistakes. Every value comes from a token: copy the structure, never replace a token with a number. Plan the page first with `choreography.md`.

Recipes marked **CSS** need only `tokens.css`, `apis.css` and, where said, `apis-motion.js` in `<head>` without `defer`. Recipes marked **Motion** use `apis-motion-presets.js` with Motion (motion.dev) inside a MotionConfig with reducedMotion "user".

## 1. Hero entrance (the orchestrated moment)

When: once per page, on the first screen of a home or landing page.

CSS:

```html
<section class="hero">
  <p class="ap-overline ap-rise" style="--ap-i: 0">Zurich, since 2019</p>
  <h1 class="ap-display-xl ap-rise" style="--ap-i: 1">Websites for small Swiss studios</h1>
  <p class="ap-rise" style="--ap-i: 2">Designed and built in four weeks, then looked after for years.</p>
  <div class="actions ap-rise" style="--ap-i: 3">
    <a class="ap-btn ap-btn--primary" href="/contact">Book a call</a>
  </div>
  <svg class="hero-comb" aria-hidden="true"><!-- each cell: class="ap-cell-in" style="--ap-i: n" --></svg>
</section>
```

Motion (React):

```jsx
import { motion } from "motion/react";
import { hero } from "./apis-motion-presets.js";

<motion.section {...hero.parent}>
  <motion.p className="ap-overline" {...hero.child} custom={0}>Zurich, since 2019</motion.p>
  <motion.h1 className="ap-display-xl" {...hero.child} custom={1}>Websites for small Swiss studios</motion.h1>
  <motion.div className="actions" {...hero.child} custom={2}>…</motion.div>
</motion.section>
```

Reduced motion: everything is in place at first paint. Mistakes: animating the hero on every page; more than 5 steps; animating the h1 letter by letter; starting the sequence after a loader.

## 2. Section reveal

When: content blocks below the first screen of a site page: section heads, figures, quotes, cards. Not on running text in an article, not in tools.

CSS (with `apis-motion.js`):

```html
<section class="section">
  <header class="section-head" data-ap-reveal>
    <h2 class="ap-headline">Recent work</h2>
  </header>
  <div class="grid-3">
    <a class="ap-card ap-card--interactive" href="/work/alpine" data-ap-reveal>…</a>
    <a class="ap-card ap-card--interactive" href="/work/lago" data-ap-reveal>…</a>
    <a class="ap-card ap-card--interactive" href="/work/vigna" data-ap-reveal>…</a>
  </div>
</section>
```

The script gives siblings their stagger index (at most 5 steps). For content added later (a "show more", a client-side route), call `Apis.motion.reveal(container)`.

Motion (React): `<motion.section {...reveal}>`. Vanilla Motion: `revealOnScroll({ animate, inView }, "[data-reveal]")`, called early.

Reduced motion: blocks are simply visible. Mistakes: a reveal on every paragraph; revealing something already on the first screen (it flashes); replacing the reveal with a scroll-linked animation (see recipe 6).

## 3. Page transitions on a multi-page site

When: a site of separate HTML pages (static sites, server templates). Supported by the View Transitions API across documents; other browsers just navigate.

CSS, in the site stylesheet, on every page:

```css
@media (prefers-reduced-motion: no-preference) {
  @view-transition { navigation: auto; }
  ::view-transition-old(root) { animation: page-out calc(var(--duration-slow) * 0.7) var(--ease-exit) both; }
  ::view-transition-new(root) { animation: page-in var(--duration-slow) var(--ease-standard) both; }
}
@keyframes page-out { to { opacity: 0; } }
@keyframes page-in { from { opacity: 0; transform: translateY(var(--motion-rise)); } }
```

Keep the site header still during the change by giving it its own name: `.site-header { view-transition-name: site-header; }`.

Reduced motion: no animation, `apis.css` also switches off every view transition. Mistakes: transitions longer than `duration-slow`; sliding pages sideways; forgetting the header, which then fades and jumps.

## 4. Shared element: card to page

When: a card image that becomes the hero of the page it opens (projects, articles). One shared element per transition, two at most.

```html
<!-- list page: a unique name per card -->
<a class="ap-card ap-card--interactive" href="/work/alpine">
  <img src="alpine.jpg" alt="" style="view-transition-name: work-alpine">
</a>

<!-- project page: the same name on the hero image -->
<img class="hero-image" src="alpine.jpg" alt="Alpine hut, terrace at dusk" style="view-transition-name: work-alpine">
```

```css
::view-transition-group(*) { animation-duration: var(--duration-slow); animation-timing-function: var(--ease-standard); }
```

In a single-page app, wrap the route change in document.startViewTransition (or the router's view-transition option) and set the names the same way. Reduced motion: none. Mistakes: the same name twice on one page (the transition is skipped); images with different aspect ratios (they stretch: crop both to the same ratio, or animate only the frame); names on every card of a long list when only the clicked one matters.

## 5. Route changes in a React app

When: an app where pages change without a reload and the router has no view transitions.

```jsx
import { AnimatePresence, motion } from "motion/react";
import { reveal, exitTransition } from "./apis-motion-presets.js";
import { duration, ease } from "./apis-motion-tokens.js";

<AnimatePresence mode="wait" initial={false}>
  <motion.main key={location.pathname}
    initial={{ opacity: 0, y: reveal.initial.y }}
    animate={{ opacity: 1, y: 0, transition: { duration: duration.slow, ease: ease.standard } }}
    exit={{ opacity: 0, transition: exitTransition(duration.slow) }}>
    {page}
  </motion.main>
</AnimatePresence>
```

Tools use this only for the content area, never for the shell. Mistakes: keys that are array indexes; animating the layout of the whole page; waiting for data before the exit starts.

## 6. Scroll progress and a header that settles

When: long articles (reading progress) and sites with a tall header. These are tied to the scroll position, so they must show information, not decorate: Apis has no parallax.

```css
.reading-progress { position: fixed; inset: 0 0 auto; height: 4px; background: var(--accent); transform-origin: 0 50%; transform: scaleX(0); z-index: var(--z-sticky); }
@supports (animation-timeline: scroll()) {
  .reading-progress { animation: progress linear both; animation-timeline: scroll(root); }
  @media (prefers-reduced-motion: no-preference) {
    .site-header { animation: header-settle linear both; animation-timeline: scroll(root); animation-range: 0 120px; }
  }
}
@keyframes progress { to { transform: scaleX(1); } }
@keyframes header-settle { to { box-shadow: var(--elevation-1); } }
```

The progress bar stays with reduced motion: it follows the user's own scroll and carries information. Without support for scroll-driven animations the bar is not shown (keep it at scale 0 or hide it).

Do not rebuild the section reveal with a view timeline: a view-timeline animation plays backwards when the user scrolls up, while an Apis reveal happens once. Mistakes: parallax layers; scroll-jacking libraries that take over the wheel; animating height or padding of the header (animate shadow, colour or transform only).

## 7. Dialogs, popovers and menus

When: any overlay. They open from the control that opened them, never from the centre of the screen, and never from scale 0.

CSS, native `<dialog>` and popover:

```css
.dialog, [popover] {
  opacity: 1; transform: none;
  transition: opacity var(--duration-slow) var(--ease-standard), transform var(--duration-slow) var(--ease-standard), overlay var(--duration-slow) allow-discrete, display var(--duration-slow) allow-discrete;
}
@starting-style { .dialog[open], [popover]:popover-open { opacity: 0; transform: scale(var(--motion-enter-scale)); } }
.dialog:not([open]), [popover]:not(:popover-open) {
  opacity: 0; transform: scale(var(--motion-enter-scale));
  transition-duration: calc(var(--duration-slow) * 0.7); transition-timing-function: var(--ease-exit);
}
```

Set transform-origin to the side of the trigger (a menu under a button: top left or top right). Motion (React): the overlay preset inside AnimatePresence. Reduced motion: durations are zero, the overlay appears and disappears. Mistakes: animating the backdrop blur; moving focus only after the animation; Esc not closing during the animation.

## 8. Accordions and details

When: FAQ, settings groups. Apis does not animate height: the content appears in place, then fades in.

```css
details[open] > .details-body { animation: details-in var(--duration-base) var(--ease-standard); }
details > summary .chevron { transition: transform var(--duration-base) var(--ease-standard); }
details[open] > summary .chevron { transform: rotate(180deg); }
@keyframes details-in { from { opacity: 0; } }
```

Reduced motion: no fade, no rotation (durations are zero). Mistakes: animating height or max-height; closing animations that delay the click.

## 9. A value that changes in place

When: a number, a label, a price, a status that updates while the user looks.

Motion (React):

```jsx
<AnimatePresence mode="popLayout" initial={false}>
  <motion.span key={total} className="ap-num" {...swap}>{total}</motion.span>
</AnimatePresence>
```

Numbers use `ap-num` (tabular figures) so the width does not jump. Counting up from zero only when the number is the page's orchestrated moment, within `duration-reveal`; never on dashboards. Reduced motion: opacity only (the preset leaves out its blur). Mistakes: animating a number on every poll; keys that do not change with the value.

## 10. Loading

When: content that takes time. Skeletons are still shapes in the content's place (`surface-sunken`, the content's radius), without shimmer: a loop next to text breaks the Apis rule. When content arrives it replaces the skeleton with the swap crossfade or a plain fade in `duration-base`. The `ap-spinner` is for actions in progress inside a button. Mistakes: a spinner for the whole page; skeletons with a different layout than the content (it jumps).

## 11. Hover on links, cards and images

When: pointers that hover. Only linked cards react (`ap-card--interactive` lifts 2px); an image may zoom to 1.03 inside its frame.

```css
@media (hover: hover) and (pointer: fine) {
  .card-media { overflow: hidden; }
  .card-media img { transition: transform var(--duration-base) var(--ease-standard); }
  a:hover .card-media img { transform: scale(1.03); }
}
```

Mistakes: hover effects on cards that are not links; hover that changes layout; animated focus rings.

## 12. Theme switch

When: the theme button. `<button class="ap-btn ap-btn--tertiary" aria-label="Switch theme" onclick="Apis.motion.toggleTheme(this)">…</button>` expands the new theme in a circle from the button in `duration-theme`. The circle is scoped to `ap-theme-switching`, so it does not interfere with page transitions. Reduced motion: the theme changes at once.
