# UNDENIABLE — Streetwear Print-on-Demand

<!--
This file defines project-level instructions for any agent (Hermes, Claude Code, Codex, Cursor, OpenCode) working on this project.
It is loaded automatically by Hermes when working in this directory.
-->

## Brand Identity

UNDENIABLE is a streetwear print-on-demand brand. Drops every Friday, limited edition runs.

### Design Aesthetic: Neo-Y2K / Acid Graphics

- **Primary pink:** `#FF2D95`
- **Secondary blue:** `#2563EB`
- **Background cream:** `#FFF8F0`
- **Accent yellow:** `#FACC15` / `#FFD700`
- **Text:** Near-black `#1A1A1A` on cream, white on dark sections
- **Gradient hero:** `bg-gradient-to-br from-pink-200 via-yellow-100 to-blue-200`
- **Typography:** `Anton` (headings, bold condensed), `Epilogue` (body/sans-serif), `JetBrains Mono` (code)
- **Borders:** Black 2px solid (`border-2 border-black`)
- **Shadows:** Neo-brutalist — hard shadows, no rounding (`shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]`)
- **Starburst decorations:** Y2K-style sparkle/star motifs for hero sections
- **Text Scramble:** Anime.js v4 text scramble effects on key headings
- **DO NOT** use dark backgrounds, terminal aesthetics, or "crypto scam" vibes

### DOs and DON'Ts

- ✅ Hot pink, electric blue, lime green, warm cream
- ✅ Bold Anton typography, oversized headings
- ✅ Black solid borders, neo-brutalist shadows
- ✅ Gradient hero sections (pink → yellow → blue)
- ✅ Limited edition / "numbered drop" language
- ❌ Dark/black backgrounds for main content
- ❌ Terminal/crypto/hacker aesthetics
- ❌ Subdued minimalist vibes
- ❌ Rounded everything (some rounding OK for inputs)

## Tech Stack

- **Framework:** Next.js 16.2.9 (App Router)
- **Language:** TypeScript (strict)
- **Styling:** Tailwind CSS v4
- **UI Components:** shadcn/ui (base-ui based)
- **Animation:** anime.js v4
- **State:** Zustand (cart)
- **Commerce:** Shopify Storefront API (GraphQL)
- **Fonts:** Anton (headings), Epilogue (body), JetBrains Mono (code)
- **Icons:** lucide-react

### Important Next.js 16 Quirks

This is NOT the Next.js from training data. When in doubt, check `node_modules/next/dist/docs/` for the relevant guide — breaking changes in App Router conventions, caching, and data fetching exist. Heed deprecation notices.

## Project Structure

```
src/
├── app/
│   ├── globals.css            # Tailwind v4 imports + custom Y2K CSS
│   ├── layout.tsx             # Root layout (fonts, Navbar, Footer, CartProvider)
│   ├── page.tsx               # Homepage — hero + product grid
│   ├── product/[handle]/
│   │   └── page.tsx           # Product detail page (SSG)
│   └── api/revalidate/
│       └── route.ts           # Shopify webhook revalidation endpoint
├── components/
│   ├── ui/                    # shadcn primitives (button, card, sheet, etc.)
│   ├── product/               # ProductCard, ProductGrid, AddToCartButton
│   ├── common/                # Navbar, Footer, Starburst, TextScramble
│   └── cart/                  # CartDrawer
├── hooks/
│   └── useAnimeOnScroll.ts    # Scroll-triggered anime.js animations
├── lib/
│   ├── shopify/
│   │   ├── client.ts          # GraphQL fetch wrapper
│   │   ├── queries.ts         # Storefront API queries
│   │   └── index.ts           # Re-exports (getProducts, getProduct, etc.)
│   ├── utils.ts               # cn() helper, formatPrice
│   └── seo.ts                 # SEO metadata helpers
├── store/
│   ├── cart.ts                # Zustand cart store
│   └── cart-provider.tsx      # React context provider
└── types/
    └── shopify.ts             # Shopify GraphQL type definitions
```

## Common Commands

```bash
npm run dev          # Start dev server (localhost:3000)
npm run build        # Production build
npm run lint         # ESLint
```

## Three-Layer Knowledge Integration

This project uses a **three-layer context system** that binds code knowledge + session memory + personal vault together. The `project-context` skill (loaded automatically) codifies the workflow.

```
Layer 1: 🔍 Graphify   → Code structure, deps, call graphs (graphify-out/)
Layer 2: 🧠 MemPalace   → Design decisions, patterns, session summaries (wing: undeniable)
Layer 3: 📓 Obsidian    → Permanent knowledge vault (mined into MemPalace obsidian wing)
```

### Session Start Checklist
1. ✅ `project-context` skill loaded automatically
2. Query the **Graphify** graph: `graphify query "what changed?"` or check `graphify-out/GRAPH_REPORT.md`
3. Check **MemPalace** for existing context: `mempalace_list_drawers(wing="undeniable")`
4. Resume from last session summary in `undeniable/sessions/`

### Graphify (Code Graph)

Built at `graphify-out/` for this project. 217 nodes, 295 edges across 17 communities.

```bash
graphify query "how does X connect to Y?"          # Ask the graph
graphify path "ComponentA" "ComponentB"             # Shortest path
graphify explain "FunctionName"                     # Node explanation
graphify update .                                   # Re-extract code (no API cost)
```

God nodes (most connected): `cn()` (43 edges), `useCart`, `ShopifyProduct`, `AddToCartButton`

### MemPalace Convention

- Wing: `undeniable`
- Rooms: `design-system/`, `components/`, `shopify/`, `architecture/`, `decisions/`, `sessions/`
- After any significant design decision, file it IMMEDIATELY: `mempalace_add_drawer(wing="undeniable", room="decisions", content="...")`
- Before building, search the wing for existing patterns
- End each session: file a `sessions/` drawer with what was done and what's next

## Agentic Workflow

### How to Work on This Project

1. **Load AGENTS.md context first** ✅
2. **Check MemPalace** before building — search the `undeniable` wing for existing patterns and decisions
3. **Query Graphify** for codebase relationships — faster than grepping files
4. **Use Context7** for library docs — Next.js, Tailwind, or Shopify API questions
5. **Delegate parallel work** — `delegate_task` for independent subtasks (max 3 concurrent)
6. **Save non-trivial workflows as skills** — 5+ tool calls, tricky bugs, or anything you'd want to reuse

### Git Workflow

- Branch from `main` for features
- Commit with conventional commits: `feat:`, `fix:`, `style:`, `refactor:`, `docs:`
- Run `npm run build` before pushing

## Environment

Required env vars (set in `.env.local`):
- `SHOPIFY_STOREFRONT_API_URL` — Storefront GraphQL endpoint
- `SHOPIFY_ACCESS_TOKEN` — Storefront API access token
