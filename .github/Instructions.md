
Act as a senior UI/UX engineer specializing in accessible luxury portfolios. Upgrade the existing Jayvon Armani portfolio as a polished, versatile showcase for photography, AI art, digital art, identity design, and video.

First, inspect the existing site
Before changing code, review instructions.md, README.md, the HTML pages, assets/css/site.css, assets/js/site.js, and assets/data/work.json.
This is a static, multi-page website for Jayvon Armani (jaydenxxl) in Second Life. Preserve its existing pages, content, working navigation, service information, contact links, and gallery assets. Keep index.html as the homepage; build the main showcase into work.html and keep photography.html as the focused photography gallery. Do not replace the site with a single-page application or add a framework, build step, external dependency, or CDN.

Art direction
Keep the site frame luxurious and dark: near-black and obsidian surfaces, soft ivory and silver text, and restrained champagne gold or bronze accents. Let each project retain its own colors and art direction; do not apply a global dark or desaturated filter to gallery artwork.
Use the existing shared CSS variables and components wherever possible. Keep the layout spacious, editorial, responsive, and easy to scan. Favor clear hierarchy and subtle transitions over dense labels, constant animation, or decorative effects that compete with the work.

1. HTML structure
   Build on the existing Work page with:

A refined hero featuring a short introduction and a representative portfolio image.
A compact filter bar for All, Photography, AI Art, Digital Art, Logos, and Video.
A responsive gallery whose cards suit both portrait and landscape work. Each card should show the artwork clearly, with a restrained category or title treatment and an obvious “view larger” affordance.
The existing photography, AI studies, identity concepts, and video archive, organized as clear sections.
A concise Process & Capabilities section that reflects the services listed on the site: photography and editing; logos, HUDs, and graphics; AI and motion; Second Life scripting, websites, and Discord setup; event planning and decoration; creator and social-media support; and wellness sessions.
The existing contact route and navigation.
Keep the homepage’s work preview concise and consistent with the new gallery.

2. CSS
   Continue using assets/css/site.css as the shared stylesheet; do not create a competing styles.css.

Preserve and refine the existing black, silver, and gold theme variables.
Use responsive CSS Grid for the gallery, adapting gracefully to desktop, tablet, and mobile.
Apply image zoom and gold-accent overlays subtly on hover and keyboard focus. Keep a visible enlarge affordance on touch screens.
Style the image viewer as a calm, high-contrast panel with a large media area and a separate metadata area.
Use smooth, brief transitions and support prefers-reduced-motion.
Add glass effects only where they improve readability and hierarchy; avoid reducing contrast behind text.
Keep focus indicators visible and layouts free from horizontal overflow.
3. JavaScript
Extend assets/js/site.js; preserve its mobile navigation, copyright-year, gallery rendering, video playback, and existing image-viewer behavior.

Add category filtering that works with the existing JSON data, updates the selected filter accessibly, and does not unexpectedly scroll the user.
Keep image cards keyboard-operable and open them in the accessible enlarged view.
Show available metadata such as title, category, description, AI prompt, tools, and resolution. Use values from the collection data and allow new metadata fields to be added over time.
Use the full-resolution source when a fullSrc value exists; otherwise use src.
Support previous/next navigation, Escape and backdrop closing, focus return, and video controls where relevant.
Add subtle reveal-on-scroll using IntersectionObserver, but leave content visible if JavaScript is unavailable and respect reduced-motion preferences.
Keep filtering and the viewer lightweight, using native browser APIs and DOM methods.
Portfolio upgrades
Include these upgrades in the implementation plan and structure:

Old-shoot archives: allow optional year or collection fields so shoots can be organized into archives when that information is available.
Project detail pages: support dedicated editorial case-study pages for selected shoots or identity projects, with a clear route back to the work gallery.
Search: keep the archive easy to browse now; add a search field only when the collection has grown enough for search to be useful.
Video polish: support poster images, duration, and format labels for video entries when video files are available.
Richer metadata: support optional prompts, tools used, and resolution in the JSON, and display those details in the image viewer when present.
You may create fictional demo projects and sample metadata to make the portfolio feel complete. Present invented projects as concepts or demo work so visitors can distinguish them from completed commissions. Keep video playback tied to an actual video file; where none exists, use a polished, clearly labeled demo poster or a future-ready empty state rather than a fake playable clip.

Gallery data and content
Keep gallery content data-driven through assets/data/work.json. Map existing ai-generated items to the visible AI Art filter without breaking the current data. Add support for digital-art, logos, and video entries so future work can be added without rewriting the gallery.
When a category needs sample content, you may create fictional project titles, descriptions, prompts, tools, and specifications as clearly labeled concept/demo entries. Keep sample artwork and mock data visually polished and consistent with the site's luxury direction.
The enlarged view should display the available title, label, category, description, and any optional metadata. Gallery images should open within their own collection. Keep the existing identity concepts and storyboard clearly identified as concepts.

Quality bar
Use semantic HTML, descriptive alt text, accessible buttons, and progressive enhancement. Keep paths relative and compatible with the existing static-site setup. After implementation, briefly report which files changed, which categories contain supplied or demo work, what remains ready for future media, and what you visually checked at desktop and mobile widths. -- how to make it token saving prompt  ?  or can i use md file to let github copilot access it
