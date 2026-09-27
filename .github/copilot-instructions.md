# Website Instructions

Guidance for maintaining the Jayvon Armani portfolio: its visual theme, page structure, content standards, and JavaScript features.

## Website purpose

This is a multi-page portfolio for Jayvon Armani, known in Second Life as `jaydenxxl`. It presents creative services, personal work, Second Life projects, photography, and AI-generated visual studies.

The website is plain HTML, CSS, and JavaScript. There is no framework, package manager, compilation step, or build command. Keep paths relative so the pages can be viewed locally and hosted as a static site.

## Visual theme

Use a restrained luxury frame around the work:

- Near-black surfaces create depth and contrast.
- Silver and soft ivory carry most of the text and interface detail.
- Champagne gold is a selective accent for links, small labels, fine rules, and calls to action.
- Let each photograph, logo, illustration, or video keep its own color palette. Do not apply a global dark, monochrome, or desaturation treatment to submitted artwork.
- Use editorial serif type for large headings and a clear sans-serif for navigation, labels, and reading text.
- Prefer open spacing, deliberate alignment, fine borders, and a small number of clear actions. Avoid crowded grids, excessive decoration, and motion that competes with the portfolio.

Shared theme variables are defined at the top of `assets/css/site.css`:

| Variable           | Value                        | Use                                             |
| ------------------ | ---------------------------- | ----------------------------------------------- |
| `--ink`          | `#0a0a0b`                  | Main page background                            |
| `--ink-soft`     | `#111214`                  | Secondary dark surface                          |
| `--ink-raised`   | `#18191b`                  | Raised panels                                   |
| `--paper`        | `#f0efeb`                  | Primary light text                              |
| `--muted`        | `#b4b5b7`                  | Supporting text                                 |
| `--subtle`       | `#85878a`                  | Quiet labels                                    |
| `--copper`       | `#aa8b55`                  | Deep gold accent (legacy variable name)         |
| `--copper-light` | `#d1b577`                  | Champagne-gold highlight (legacy variable name) |
| `--silver`       | `#d6d7d9`                  | Silver detail                                   |
| `--rule`         | `rgba(214, 215, 217, .14)` | Fine borders and dividers                       |

Use the variables rather than repeating color literals. The existing `--copper` names are retained for compatibility; their values are gold. Keep one-off colors local to artwork that intentionally uses a separate art direction.

## Pages and shared components

- `index.html` — Introduction and a concise service overview.
- `work.html` — Photography archive, AI visual studies, identity concepts, and motion/video areas.
- `photography.html` — Photography collection.
- `services.html` — Detailed descriptions of photography, design, motion and AI, technology, events and spaces, creator support, social media, and wellness.
- `about.html` — About Jayvon Armani and creative approach.
- `contact.html` — Second Life enquiries and the JaySL Studios Linktree.
- `assets/css/site.css` — Shared theme, page layouts, galleries, responsive rules, and image-viewer styling.
- `assets/js/site.js` — Shared navigation, collection rendering, and enlarged image view.
- `assets/data/work.json` — Structured photography and AI collection data.
- `assets/images/` — Local website images and gallery artwork.

Keep the header, navigation labels, footer, page width, and spacing consistent across pages. If a page’s navigation changes, update the matching navigation in the other HTML pages too.

## Responsive and accessibility rules

- The navigation changes to a button-controlled menu at `760px`.
- Gallery and service layouts adapt at the existing `1100px`, `900px`, `760px`, and `480px` breakpoints. Follow the established rules in `assets/css/site.css` rather than adding fixed-width layouts.
- Keep visible keyboard focus styles. Use semantic headings, descriptive image alt text, labelled controls, and adequate color contrast.
- Honor `prefers-reduced-motion`. Keep animation optional and subtle.
- Image tiles are buttons: they can be opened by keyboard as well as pointer or touch. The enlarged view supports Escape to close, left/right arrow keys, previous/next buttons, backdrop close, and return of focus to the image that opened it.
- On touch screens, the “View larger” hint is visible without hover.

## Adding or editing gallery images

1. Put an optimized image in `assets/images/`. Use a useful filename, a web-friendly file size, and enough resolution to remain clear in the enlarged view.
2. Add an item to the `items` array in `assets/data/work.json`:

```json
{
  "src": "assets/images/example-portrait.jpg",
  "alt": "A concise description of the visible image.",
  "title": "Example portrait",
  "category": "portrait",
  "label": "Personal visual study",
  "featured": false,
  "mediaType": "photography",
  "description": "A short note about the setting, creative direction, or visual approach."
}
```

3. Use `mediaType: "photography"` for photography or `mediaType: "ai-generated"` for AI-generated image studies. The matching gallery roots in the HTML decide which items appear in each section.
4. Set `alt` to describe the image for someone who cannot see it. Use `description` for additional context; do not repeat the alt text.
5. Keep labels accurate. Mark personal experiments as studies or concepts. Never imply that a concept is a completed client commission.
6. The gallery reads the JSON with JavaScript. The `noscript` blocks in `work.html` and `photography.html` are static fallbacks; update them if supporting a no-JavaScript version of a new image section matters.

The image viewer displays the item’s title, label, category, description, and collection position. Gallery images open in the context of their own collection. The Work page’s featured image, identity SVGs, and storyboard stills also open in the viewer.

## Adding a video

The Work page’s moving-image archive is ready for local MP4 or WebM files. Add an entry to `assets/data/work.json` with `mediaType: "video"` and `format: "video"`:

```json
{
  "src": "assets/video/example-reel.mp4",
  "poster": "assets/images/example-reel-poster.jpg",
  "mimeType": "video/mp4",
  "alt": "A short description of the video.",
  "title": "Example reel",
  "category": "ai-motion",
  "label": "Motion study",
  "featured": false,
  "mediaType": "video",
  "format": "video",
  "description": "A short explanation of the clip and its direction."
}
```

The gallery renders video entries with the browser’s native controls. The poster is shown before playback. Keep video files reasonably compressed and use a poster with the same aspect ratio. Do not list a video as completed work until its actual video file has been added.

## JavaScript behavior

`assets/js/site.js` is shared across the pages and checks for the elements it needs before acting:

- Updates the copyright year automatically.
- Adds the small-screen navigation behavior and Escape-to-close support.
- Fetches and validates the gallery JSON, then renders the items for each `data-gallery-root` according to its `data-gallery-media-type`.
- Shows a small set of preview images and an honest notice if gallery data cannot load.
- Opens images in a native accessible `<dialog>` with descriptive details and collection navigation.
- Renders `format: "video"` entries using HTML video controls.

When changing the gallery renderer, keep dynamic content assigned with `textContent` or DOM properties. Do not interpolate image descriptions or titles into HTML strings.

## Local preview and publishing

Open `index.html` directly or serve this folder with any local static file server. Relative page and asset paths should continue to work from the site root. Before publishing, check that image/video paths exist and that each media item has accurate title, label, alt text, and description. GitHub setup and publishing are intentionally deferred until the site is ready.


# Jayvon Armani (jaydenxxl) Portfolio v2.0 - Copilot Execution Directive

## Architecture & Constraints

- **Stack:** Static HTML5, CSS3, Vanilla JS (ES6+), JSON-driven.
- **Strict Limits:** NO SPA frameworks, NO build steps, NO extra npm packages, NO CDN dependencies. Keep existing file paths relative.
- **Core Files:** `index.html`, `work.html`, `photography.html`, `assets/css/site.css`, `assets/js/site.js`, `assets/data/work.json`.

---

## 1. Visual & Art Direction (Accessible Luxury)

- **Palette:** Deep obsidian/near-black background, soft silver/ivory text, champagne gold/bronze accents.
- **Media Preservation:** DO NOT apply desaturation or dark overlays over gallery images. Artwork must retain native colors.
- **UX Polish:** Glassmorphism (`backdrop-filter`) for subtle UI contrast only. Respect `prefers-reduced-motion`. Clear focus indicators (`:focus-visible`).

---

## 2. Page & Gallery Upgrades (`work.html` & `index.html`)

- **Hero:** Compact introduction + hero showcase image.
- **Filter Bar:** Accessible, tab-styled filter buttons (`All`, `Photography`, `AI Art`, `Digital Art`, `Logos`, `Video`).
- **Layout:** CSS Grid layout supporting portrait, landscape, and video cards responsive across mobile, tablet, and desktop.
- **Card UI:** Subtle hover zoom, champagne gold badge overlay, clear enlarge icon/button for touch devices.
- **Sections:** Filterable Main Gallery, Archive by Year/Collection, Services & Capabilities (Photography, Logos/HUDs, AI/Motion, SL Scripting/Web/Discord, Event Decor, Creator Support, Wellness).

---

## 3. Stylesheet Enhancements (`assets/css/site.css`)

- Re-use existing `:root` CSS variables for colors, fonts, and transitions.
- Responsive CSS Grid (`repeat(auto-fill, minmax(300px, 1fr))`) for fluid responsiveness without horizontal overflow.
- Accessible Lightbox/Modal styling: High-contrast modal container, crisp media viewport, separate dark-panel metadata drawer.

---

## 4. JS & Data Enhancements (`assets/js/site.js` & `assets/data/work.json`)

- **Preserve Existing JS:** Keep mobile nav, copyright auto-year, and video handlers intact.
- **Filter Logic:** Accessible filtering without page scroll jumps. Map legacy `"ai-generated"` items to the `AI Art` filter tag smoothly.
- **Data Schema (`assets/data/work.json`):**
  Support optional/extensible metadata attributes:
  ```json
  {
    "id": "item-01",
    "title": "Project Title",
    "category": "ai-art", // "photography", "digital-art", "logos", "video"
    "src": "assets/img/thumb.jpg",
    "fullSrc": "assets/img/full.jpg",
    "description": "Editorial summary...",
    "year": "2026",
    "isConcept": false,
    "metadata": {
      "prompt": "Midjourney / SL RAW render prompt...",
      "tools": "Photoshop, Midjourney, Maya",
      "resolution": "3840x2160",
      "duration": "0:45" // For videos
    }
  }
  ```
