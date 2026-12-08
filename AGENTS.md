<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Layout rules

- Apply 16px of horizontal page padding on screens narrower than 744px and 40px on screens 744px and wider. Use an exact 744px breakpoint.
- Homepage: Use a fluid, full-width layout. Let the content stretch across the viewport within the horizontal page padding.
- Project and case study pages: Center the content container within the horizontal page padding and cap the container at 1600px wide.
