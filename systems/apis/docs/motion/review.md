# Motion guide: review and fix

Use this when you finish a page, and when the user asks you to review, improve or remove animations. A review has three passes: find what is missing, remove what does not earn its place, fix what is broken.

## Pass 1: what is missing

- The page has one orchestrated moment if its type allows one (`choreography.md`, budget table), and none if it does not.
- Every control has press feedback; linked cards have hover; focus is visible and does not animate.
- Overlays open from their trigger and close faster than they open.
- Values that change in place crossfade instead of jumping.
- A multi-page site has page transitions, or a deliberate reason not to.

## Pass 2: what to remove

Remove an animation when any of these is true:

- People see it many times a day and it does not orient them (lists, tabs, repeated actions).
- It animates text word by word or letter by letter, loops near text, or moves layers at different speeds on scroll.
- It is a second orchestrated moment on the same page.
- It delays something the user asked for (a loader before the content, a closing animation before navigation).
- Its duration or curve is not a token.

## Pass 3: what to fix

| Symptom | Cause | Fix |
|---|---|---|
| Content shows, disappears and shows again on load | Elements are hidden by a script that runs late | Load `apis-motion.js` in `<head>` without `defer`; call revealOnScroll before first paint |
| Blank space while scrolling fast | Reveal threshold too strict, or too many steps | Keep the script's defaults; at most 5 steps; no reveal on long running text |
| The page jumps as things arrive | Animating layout properties, or skeletons unlike the content | Animate transform and opacity only; match skeletons to the content |
| Stutter on phones | Animating width, height, padding, shadows on many elements, or big blurs | Transform and opacity only; shadow only on one header |
| The theme circle starts in a corner | toggleTheme called without the button | Pass the button: Apis.motion.toggleTheme(this) |
| Page transitions do nothing | Missing the view-transition rule on one of the two pages, the same view-transition name twice on a page, or an unsupported browser | Put the rule on every page; unique names; unsupported browsers just navigate, which is fine |
| Motion still plays with reduced motion | Hand-written durations, vanilla Motion calls without a check, or filters in React | Use duration tokens (they go to zero); check prefersReducedMotion() before animate(); avoid filters |
| An exit feels slow | Exit uses the entry duration or an entry curve | 70% of the entry on `ease-exit` (exitTransition) |

## Test before delivering

Look at every page at 1440, 768 and 390px, in light and dark, then:

1. **Reduced motion on.** Everything is in its final state at first paint; nothing moves; the theme changes at once.
2. **JavaScript off.** All content is visible and readable.
3. **Slow motion.** In the browser's animation tools, play at 10% speed: entrances follow reading order, nothing overshoots, exits are quicker than entrances.
4. **Fast scroll** to the bottom and back: no empty areas, nothing replays.

With Playwright:

```js
await page.emulateMedia({ reducedMotion: "no-preference" });
await page.goto(url);
await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
await page.waitForTimeout(1500);
const hidden = await page.$$eval("[data-ap-reveal]:not(.is-in)", (els) => els.length);
// expect hidden === 0
```
