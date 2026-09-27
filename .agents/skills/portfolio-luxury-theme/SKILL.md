---
name: portfolio-luxury-theme
description: Use when changing the Jayvon Armani portfolio's visual system, shared layouts, colors, typography, spacing, or page-level art direction.
---

# Luxury Theme and Layout

Maintain the multi-page portfolio's restrained black, silver, and champagne-gold frame while allowing each project to retain its own visual palette.

## Before editing

- Read the root `instructions.md` and inspect the relevant HTML and `assets/css/site.css`.
- Reuse the existing page structure and CSS components. Do not replace the static multi-page site with a framework or single-page application.
- Check current theme variables at the top of `assets/css/site.css` before adding colors.

## Art direction

- Base surfaces: `--ink: #0a0a0b`, `--ink-soft: #111214`, and `--ink-raised: #18191b`.
- Text: `--paper: #f0efeb`, `--muted: #b4b5b7`, and `--subtle: #85878a`.
- Accents: `--copper: #aa8b55` and `--copper-light: #d1b577` are legacy token names for deep gold and champagne gold; `--silver: #d6d7d9` is available for silver details.
- Use the serif display and sans-serif body stacks already defined in `:root`.
- Keep artwork at full color. Do not globally recolor, darken, or desaturate photographs, AI studies, logos, or videos.
- Favor open spacing, readable type, thin dividers, confident image scale, and small restrained interactions. Avoid dense labels, excessive gradients, and persistent motion.

## Implementation

- Make shared changes in `assets/css/site.css`; keep page-specific rules grouped and named for their component/page.
- Preserve existing CSS custom properties and responsive breakpoints. Add new tokens only for reusable design needs.
- Maintain a consistent header, navigation, footer, content width, button language, and focus style across pages.
- If the shared stylesheet URL is cache-versioned in the HTML files, update the same version on all pages after changing the CSS.
- Check the rendered page at desktop and mobile widths and confirm there is no horizontal overflow.
