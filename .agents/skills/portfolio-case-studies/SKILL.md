---
name: portfolio-case-studies
description: Use when creating editorial project detail pages, organizing older shoots into archives, or planning growth features such as gallery search.
---

# Project Pages and Archives

Use this skill when selected portfolio entries need more storytelling than a gallery card and image viewer can provide.

## Editorial project pages

- Keep the current site multi-page and use standalone static HTML pages for case studies; do not add client-side routing.
- A project page can include a hero image, short brief, creative direction, process, tools/materials when known, final images/video, and related work links.
- Keep the existing header and footer consistent. Link back to the appropriate Work, Photography, or media category.
- Add only projects that have enough material for an editorial page. Use a clearly labelled spec/concept project when the content is fictional demo work.

## Shoot archive

- Support optional `year` and `collection` fields in `assets/data/work.json` so older work can be grouped without inventing dates for existing material.
- Group related portraits, nightlife/events, and studio shoots with quiet headings and minimal navigation. Avoid repeating the same full gallery in multiple sections.
- Keep all current images discoverable from the main archive.

## Search and future growth

- Do not add search to a small catalogue. Reassess once the archive has enough entries that manual category browsing becomes difficult.
- If search is added, search accessible text fields such as title, category, label, collection, and description; keep it fast and visibly clearable.
- Keep filter state, search results, empty states, and counts understandable to keyboard and screen-reader users.
- Treat generated demo project dates, prompts, clients, and details as fictional. Clearly label the project as a demo or spec concept.
