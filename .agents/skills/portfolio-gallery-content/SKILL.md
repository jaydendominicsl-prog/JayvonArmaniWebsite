---
name: portfolio-gallery-content
description: Use when adding, editing, organizing, or describing images, AI art, logos, videos, or metadata in the portfolio galleries.
---

# Gallery Content and Media Data

The gallery catalogue lives in `assets/data/work.json`. `work.html` and `photography.html` render matching entries using `data-gallery-media-type` roots.

## Catalogue conventions

Each gallery item uses `src`, `alt`, `title`, `category`, `label`, `featured`, `mediaType`, and `description`. The renderer currently accepts the media types `photography`, `ai-generated`, `logo`, `video`, and `archive`; `format: "video"` selects native video playback. An omitted format is treated as an image.

Optional fields can include `fullSrc`, `poster`, `mimeType`, `year`, `collection`, `prompt`, `tools`, `resolution`, `duration`, and `formatLabel`. Only add fields relevant to a given item. Keep paths relative to the website root.

## Content creation

- Use concise, descriptive alt text for visible image content. Use the description for creative context rather than repeating alt text.
- Use categories such as `portrait`, `nightlife`, `studio`, `ai-art`, `digital-art`, `logo`, or `ai-motion` consistently.
- It is acceptable to create fictional demo projects and metadata when needed to make the design useful. Label invented items as `Demo concept`, `Spec project`, or `Self-initiated concept`; do not imply they are real client commissions.
- Optional prompt, tool, resolution, collection, or date information can be created for a clearly labeled fictional demo. Do not silently attach invented metadata to real user work.
- Add real media files before representing them as playable videos. For a video, include a working `src`, a poster where possible, and an accurate `mimeType` (`video/mp4` or `video/webm`).
- Optimize image and video file size while retaining the quality needed for the enlarged view.

When adding a new category, update its filter and gallery section as needed. If there are no entries and no demo content is requested, use a concise empty state rather than an unlabeled placeholder. Keep the `<noscript>` image fallbacks in `work.html` and `photography.html` in sync when adding important gallery sections.
