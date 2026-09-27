# Jayvon Armani — Portfolio

A responsive, multi-page static portfolio for Jayvon Armani (`jaydenxxl`) in Second Life. The site uses plain HTML, CSS, and JavaScript; it has no build step or server requirement.

## Preview locally

Open `index.html` in a browser. All pages and assets use relative paths, so the site can also be previewed from any static local web server.

## Add portfolio work

Place web-ready image files in `assets/images/` and add entries to `assets/data/work.json` to show them in the Work archive. Each item includes a title, category, descriptive alternative text, label, and short project note. Use `mediaType` values `photography`, `ai-generated`, `digital-art`, `logos`, or `video`; photography categories such as `portrait`, `nightlife`, and `studio` remain available for focused browsing. Set `src` to the gallery-sized image and optionally set `fullSrc` for the enlarged view. Optional fields include `id`, `year`, `collection`, `isConcept`, and a `metadata` object with project-specific values such as `prompt`, `tools`, `resolution`, or `duration`. Images are shown in their original color so each project can keep its own art direction. Label concepts and demo work clearly; do not attach invented metadata to supplied work.

The video archive uses the same JSON collection. Native playback is shown only when a real video file is available and the item has `mediaType: "video"` and `format: "video"`, with an MP4 or WebM `src`, a `poster` image path, and a descriptive `alt` value. Set `mimeType` to `video/mp4` or `video/webm`; include `metadata.duration` only for actual footage. A poster-only motion concept is displayed as a still image, not a fake playable clip. Use web-sized media for a quick-loading portfolio.

## GitHub Pages

When the site is ready to publish, use the website folder as the repository root and configure GitHub Pages to serve the root of the chosen branch. The static pages are built for project-site paths and do not require a build action. Repository and published site links will be added after the repository is connected.
