---
name: portfolio-media-interactions
description: Use when changing the portfolio's gallery filtering, image viewer, mobile navigation, media playback, or other browser interactions.
---

# Gallery and Media Interactions

The shared browser behavior is in `assets/js/site.js`. Extend its existing code instead of replacing the complete file: it already updates the year, controls the small-screen navigation, renders galleries from JSON, supports native video, and creates an enlarged image viewer.

## Gallery filters

- Keep filters tied to real `mediaType` or category data. Preserve the current `photography` and `ai-generated` values while allowing labels such as Photography, AI Art, Digital Art, Logos, and Video.
- Make filter controls keyboard-operable and expose the active choice with `aria-pressed` or an equivalent accessible state.
- Filtering should not unexpectedly scroll the page. Preserve the selected category when the viewer closes if practical.
- Use an unobtrusive empty state for categories with no items.

## Image viewer

- Keep gallery images in labelled buttons so the viewer works with mouse, touch, and keyboard.
- Preserve title, label, category, description, and optional metadata in the viewer. Use `fullSrc` when present; otherwise use the item `src`.
- Keep previous/next controls, ArrowLeft/ArrowRight navigation, Escape and backdrop close, and focus return to the opener.
- Use native `<dialog>` and DOM APIs. Insert data with `textContent` and element properties; do not build markup by interpolating catalogue content into HTML strings.
- The Work page's featured art, inline identity SVGs, and storyboard stills may use the same viewer when they have accurate labels and descriptions.

## Video and motion

- Render actual video entries as `<video controls preload="metadata">` with a poster and valid source type when available.
- Do not turn a still storyboard into fake video playback. Clearly label animated mockups or demo concepts.
- Keep transitions short, do not autoplay sound, and respect `prefers-reduced-motion`.

Retain progressive enhancement: page content should remain understandable if JavaScript fails or is disabled.
