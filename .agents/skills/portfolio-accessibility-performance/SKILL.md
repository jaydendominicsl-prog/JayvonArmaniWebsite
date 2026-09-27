---
name: portfolio-accessibility-performance
description: Use when reviewing or implementing responsiveness, keyboard access, screen-reader support, loading performance, or motion behavior on the portfolio.
---

# Accessibility and Performance

Apply this skill when changing shared HTML, CSS, JavaScript, gallery assets, or media playback.

## Accessibility

- Use semantic landmarks and a logical heading order. Keep the skip link, labelled navigation, and active page state.
- Give every meaningful image useful alt text. Use empty alt text only for decorative visuals.
- Ensure controls are real buttons or links with visible `:focus-visible` styles and descriptive accessible names.
- Keep the image viewer keyboard-operable, announce image counts, close on Escape, and return focus to the opening control.
- Avoid relying on color or hover alone to communicate category, focus, or clickability. Show the enlarge affordance on touch screens.
- Respect `prefers-reduced-motion`; do not hide primary content while waiting for scroll animation.

## Responsive review

- Preserve the site's breakpoints and test common desktop and narrow mobile widths.
- Check galleries, navigation, dialogs, metadata, and long headings for clipping and horizontal scrolling.
- Make sure the image viewer fits short mobile viewports and its close/navigation controls remain reachable.
- Use responsive images or `srcset` when multiple sizes are available; lazy-load offscreen gallery images.

## Performance

- Prefer compressed local images, sensible video compression, accurate posters, and native browser controls.
- Avoid dependencies for interactions that native HTML, CSS, or JavaScript can provide.
- Keep scroll effects brief and one-time where possible. Avoid autoplaying video or audio.
- Verify referenced asset paths and inspect browser console errors during a visual preview.
