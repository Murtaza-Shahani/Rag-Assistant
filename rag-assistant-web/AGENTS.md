<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

Core Directives for Code Generation

When generating or editing components for this project, always adhere to the following standards:

Routing & Sidebar Compliance:

Whenever a new page is added (e.g., src/app/analytics/page.tsx), its corresponding navigation item must be registered in src/config/routes.ts.

The sidebar component will automatically display it.

Form Validation Pattern:

Use react-hook-form combined with @hookform/resolvers/zod.

Import Zod schemas from src/schemas/.

Data Fetching Pattern:

Use TanStack React Query (useQuery, useMutation) for all server interactions.

Never fetch inside useEffect directly without React Query hooks.

UI & Styling:

Use Tailwind CSS with the established color palette (Deep Navy #0b1329, Indigo primary #2563eb, Slate background #f8fafc).

<!-- END:nextjs-agent-rules -->
