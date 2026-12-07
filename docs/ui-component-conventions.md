# UI Component Conventions

Nexus splits reusable UI building blocks into two distinct directories configured in [`components.json`](../components.json):

- `src/components/ui/` — Foundational, domain-agnostic shadcn/ui (`new-york` style) and Radix UI primitives.
- `src/components/ai-elements/` — Higher-level AI SDK Elements (`@ai-elements` registry) tailored for agent workflows, chat threads, code blocks, file trees, terminals, and previews.

## `src/components/ui/` (Shared Primitives)

Use `src/components/ui/` for general-purpose interface primitives such as `button.tsx`, `dialog.tsx`, `input.tsx`, `select.tsx`, `tabs.tsx`, `tooltip.tsx`, and `sidebar.tsx`.

### Conventions
- **Style & Tokens:** Components follow the shadcn/ui `new-york` preset with CSS variables defined in `src/app/globals.css` (`neutral` base color, Tailwind CSS 4). Use semantic tokens (`bg-background`, `bg-card`, `text-foreground`, `border-border`, `ring-ring`) rather than hardcoded colors.
- **Variants & Class Merging:** Define component variants with `class-variance-authority` (`cva`) and merge external `className` props using `cn()` from [`@/lib/utils`](../src/lib/utils.ts) (`clsx` + `tailwind-merge`).
- **Radix Composition & `data-slot`:** Wrap primitives from `radix-ui`, expose `data-slot="..."` attributes for consistent parent/child styling hooks, and support `asChild` via `Slot.Root` where appropriate (see [`src/components/ui/button.tsx`](../src/components/ui/button.tsx)).
- **Icons:** Use `lucide-react` (`iconLibrary: "lucide"` in `components.json`).
- **Keep Primitives Domain-Agnostic:** Do not import Convex hooks, Clerk auth, or feature-specific state into `src/components/ui/`. Put feature-specific wrappers in `src/features/` or `src/components/ai-elements/`.

## `src/components/ai-elements/` (AI Workflow Components)

Use `src/components/ai-elements/` for agent and IDE-oriented components (for example: `agent.tsx`, `artifact.tsx`, `code-block.tsx`, `conversation.tsx`, `file-tree.tsx`, `message.tsx`, `prompt-input.tsx`, `terminal.tsx`, `tool.tsx`, `web-preview.tsx`). These components compose primitives from `@/components/ui/*` rather than re-implementing buttons, popovers, or scroll areas.

## Extending or Adding Components

1. Check `src/components/ui/` first to see if a shadcn/ui primitive already exists.
2. Extend existing primitives via `className` or new `cva` variants instead of duplicating components.
3. For AI-specific composite UI, place or extend components under `src/components/ai-elements/` and compose `@/components/ui/*` primitives.
4. Keep components accessible (`aria-*`, keyboard navigation, `focus-visible` rings) and avoid `any` in TypeScript props.
