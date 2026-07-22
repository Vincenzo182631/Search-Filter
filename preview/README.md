# Standalone preview

`whatahotel-homes.html` is a **self-contained, single-file** build of the
landing page — all CSS and JS inlined, no external requests. Open it directly
in a browser, or publish it as an Artifact. It's what you get without running a
server.

## What differs from the real app

The real app (run via `npm run build && npx wrangler pages dev dist`) serves
full pages and APIs. To run in a single sandboxed file, the preview:

- **Uses gradient placeholders** instead of the Unsplash photos (external
  images are blocked in a sandboxed page).
- **Opens property detail as an in-page modal** instead of navigating to
  `/property/:slug` (there's no server behind a static file). The modal still
  applies the residential-only inventory filter.
- **Disables the YouTube embed** (external iframe).

Search, type/feature filters, sort, category deep-links, and the empty state
all work exactly as in the app.

## Regenerating

The build inlines the app's real SSR output, so it needs two snapshots taken
from a running dev server:

```bash
# 1. Build + run the app
npm run build
npx wrangler pages dev dist --port 3000 &

# 2. Snapshot the SSR HTML and the property data into this folder
curl -s http://127.0.0.1:3000/                       -o preview/landing.html
curl -s "http://127.0.0.1:3000/api/properties?sort=featured" -o preview/props.json

# 3. Compile Tailwind including the modal/runtime classes, then build
node preview/build.mjs   # first pass: emits HTML with class literals inlined
npx tailwindcss -c ./tailwind.artifact.config.js \
  -i ./src/styles/tailwind.css -o ./preview/artifact.css --minify
CSS_FILE=$PWD/preview/artifact.css node preview/build.mjs   # final build
```

`landing.html`, `props.json`, and `artifact.css` are intermediate build inputs
and are git-ignored; only `whatahotel-homes.html` (the deliverable),
`build.mjs`, and this README are tracked.
