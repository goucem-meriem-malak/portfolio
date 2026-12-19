# Architecture
- **Stack:** static HTML, CSS, JavaScript (small, fast, easy to host). Fonts from Google Fonts with system fallbacks.
- `index.html`: page sections, SVG illustration, metadata.
- `src/app.js`: reusable render helpers (`link`, `img`, `cover`), menu, project window.
- `src/styles.css`: colour variables at the top, mobile rules at the bottom.
- `src/data/`: all editable content.
- `public/`: favicon and images.
- **Routing:** one page with `#section` links.
