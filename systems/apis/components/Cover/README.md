# Cover

**Classes:** none. `preview.html` is self-contained: local styles on top of `tokens.css`, marked `<!-- @dsCard height=288 -->`.

Purpose: introduce the published Apis design system with one image, the card people see before they open it.

The cover is not a UI component: it has no React implementation, it is not in `references/components.md` and it never appears in a product. It is the first card of the published design system and the image of the system in the list of all systems.

**Anatomy:** a 960×288 frame on `surface`. The left half holds the words, the right half the art.
- **Words:** the name "Apis" in `font-display`, 120px, weight 700, `ink`; under it the tagline in 14px/20px, `ink-muted`. Anchored at `space-8` from the left and `space-6` from the bottom.
- **Art:** one `accent` slab (the pollen yellow, about 40% of the cover) bled off the top and right with a `radius-md` corner; three `carapace` bands across it, 48, 32 and 16 tall, narrowing like the stripes of an abdomen; a cluster of pointy-top honeycomb cells on a `space-6` lattice, in `accent-soft` (wax) or cut out in `surface`, thinning toward the name; one `info` cell on the ground, the borage flower.

**Tokens:** colours from semantic tokens (`surface`, `ink`, `ink-muted`, `accent`, `accent-soft`, `info`), so the cover follows the light and dark themes. The one exception is the `carapace` primitive for the bands: the bee black stays black in both themes, like the text on every yellow fill. Edges on `space-8` and `space-4` multiples, cell gap `space-1`.

**Text:** the system name and one tagline of at most ten words that names the source in nature: "The rigour of the hive, the colours of the meadow." No version number, no feature list.

**Changing it:** edit `preview.html` and keep the comment in the SVG that records blocks, arrangement, pattern and scales. Keep it to one yellow field (see Brand dosage in the brand book) and keep every hexagon inside the art, away from the words. `npm run check` warns if the cover is missing.

- Don't: add buttons, links or a second line of copy. The cover is an image.
- Don't: reuse the cover art as a page hero; the hero has its own honeycomb (`ap-cell-in`).
