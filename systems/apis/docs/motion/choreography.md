# Motion guide: plan the motion of a page

Read this before you write any motion code for a page or a screen. Apis motion is decided per page, not per element: first choose the one moment, then give everything else the quietest pattern that still orients. The values and rules are in the brand book, section "Motion"; the code for each pattern is in `recipes.md`; the checks before delivery are in `review.md`.

## Eight steps

1. **Name the page type** with the table below. It sets the budget.
2. **Pick the one orchestrated moment.** At most one per page, usually the hero entrance. Write it down in one sentence ("the title and portrait arrive, then the comb assembles").
3. **Choose the tool** (brand book, "Which tool"): CSS with `apis-motion.js` on sites without third-party code, Motion with the presets in React or rich interaction.
4. **Mark the reveals.** One reveal per content block (a section head, a card, a figure), never per line or per word. Siblings stagger, at most 5 steps.
5. **Decide the transitions between pages**: none, a crossfade, or one shared element (a card image that becomes the hero).
6. **Add the feedback** every control needs: press, hover on linked cards only, focus that never animates.
7. **Plan reduced motion**: what each pattern becomes (final state at once; opacity only where a change must still be noticed).
8. **Review** with `review.md` at 1440, 768 and 390px, in both themes, with and without reduced motion.

## Budget per page type

| Page type | Orchestrated moment | On scroll | To other pages | Interface |
|---|---|---|---|---|
| Home or landing page | Hero entrance: `ap-rise` on title, text and actions, `ap-cell-in` on the hero comb | Reveal per section and per card, at most 5 steps | Crossfade; the project card image shared with the project page | Press, linked-card hover, theme switch |
| Article or project page | The hero image arriving from the card that opened it | Reading progress bar; no reveals on running text | Crossfade | Press |
| Tool or app shell | None | None | In-place change of the content area (swap), no page animation | Press, state, overlays, indicators |
| Rare moment (welcome, end of a journey, first entry) | A screen sequence in reading order | None | None | Press |
| Error, legal, settings | None | None | None | Press, state |

**Frequency decides.** If people see a page many times a day, take the row below it. A dashboard opened every morning is a tool, not a landing page.

## Choreography rules

- **Reading order.** Things arrive in the order people read them: overline, title, text, actions, image. Never the image first unless the page is about the image.
- **One direction.** Everything rises (enters from below, by `motion-rise`). Nothing slides in from the sides on a page; sideways movement is reserved for carousels and drawers that the user moves.
- **Short totals.** The hero sequence is over within about 1.2 seconds: 5 steps of `duration-stagger` plus one `duration-reveal`. If a sequence needs more steps, group items so the fifth step carries the rest.
- **Exits are cheaper.** Leaving takes about 70% of entering, on `ease-exit`. During a page change the old page leaves first and quickly, then the new one arrives.
- **Nothing waits for motion.** Content is readable, links are clickable and focus works while anything animates. A user who scrolls fast sees content, not empty space.
- **Spend boldness once.** If the hero is animated, the rest of the page is quiet. If the page has a striking image, the motion around it is calmer.

## Patterns at a glance

| What happens | Pattern | Tokens |
|---|---|---|
| A control is pressed | Press | `motion-press-scale`, `duration-fast`, `ease-standard` |
| A toggle, tab or small expansion changes | State | `duration-base`, `ease-standard` |
| A menu, dialog or drawer opens | Overlay, from its origin | `motion-enter-scale`, `duration-slow`; exit on `ease-exit` |
| A block reaches the screen | Reveal | `motion-rise`, `duration-reveal`, `duration-stagger` |
| The hero arrives | Rise (the moment) | `motion-rise-hero`, `duration-reveal`, `ease-emphasis` |
| A value changes in place | Swap | `motion-blur`, `duration-base` |
| The page changes | Page transition | `duration-slow`, `motion-rise`, `ease-standard` / `ease-exit` |
| The theme changes | Theme reveal | `duration-theme`, `ease-emphasis` |

When a need is not in this table, do not invent a new movement: use the closest pattern, or no motion.
