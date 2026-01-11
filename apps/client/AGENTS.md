# AGENTS.md

This document helps AI agents work effectively in this codebase.

## Project Overview

- **Framework**: Next.js 16.1.1 with React 19.2.3 and TypeScript 5
- **Package Manager**: Bun (uses `bun.lock`)
- **UI Library**: shadcn/ui (New York style) built on Radix UI primitives
- **Styling**: Tailwind CSS v4 with CSS variables for theming
- **Charts**: Recharts 2.15.4
- **Icons**: Lucide React
- **Dates**: date-fns 4.1.0

## Essential Commands

```bash
# Development
bun run dev          # Start Next.js dev server (http://localhost:3000)

# Building
bun run build        # Production build
bun run start        # Start production server

# Code Quality
bun run lint         # Run ESLint
```

## Project Structure

```
app/                 # Next.js App Router pages
  layout.tsx        # Root layout with font configuration
  page.tsx          # Home page
  globals.css       # Global styles with Tailwind v4 and theme variables

components/
  ui/               # Base UI primitives (shadcn/ui)
  blocks/           # Reusable feature components from external registries
  commercn/         # E-commerce components
  custom/           # Custom components for this project

lib/
  utils.ts          # Utility functions (cn() for class merging)

hooks/
  use-mobile.ts     # Custom React hooks

contexts/
  palette-context.tsx # React Context providers
```

## Import Path Aliases

All imports use the `@/*` alias mapping to the project root:

```tsx
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
```

## Component Patterns

### CSS Variables for Theming

Use CSS variables for dynamic theming and previews:

```tsx
useEffect(() => {
  if (activePalette) {
    const root = document.documentElement
    root.style.setProperty("--preview-primary", palette.primary)
  } else {
    // Reset
    root.style.removeProperty("--preview-primary")
  }
}, [activePalette])
```

Apply variables with custom classes or inline styles:

```tsx
<div style={{ "--preview-primary": `var(--preview-primary, var(--primary))` }}>
  <button className="preview-bg-primary">
    Uses preview primary color
  </button>
</div>
```

Use the `<style jsx global>` tag for scoped preview styles.

### Context Providers (`contexts/`)

- Context files should include "use client" directive
- Export both the Provider component and a custom hook
- Throw descriptive error if hook is used outside Provider
- Use `crypto.randomUUID()` for generating unique IDs in client components
- Store state in the Provider, expose methods via hook

```tsx
const PaletteContext = createContext<PaletteContextType | undefined>(undefined)

export function PaletteProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<...>()
  const value = { state, addToState, removeFromState }
  return <PaletteContext.Provider value={value}>{children}</PaletteContext.Provider>
}

export function usePalette() {
  const context = useContext(PaletteContext)
  if (context === undefined) {
    throw new Error("usePalette must be used within a PaletteProvider")
  }
  return context
}
```

### Base UI Components (`components/ui/`)

These are low-level, reusable primitives:

- Use `React.ComponentProps` for type-safe prop spreading
- Use `class-variance-authority` (cva) for variant management
- Apply `cn()` utility for merging className props
- Include `data-slot` attributes for styling hooks
- Use named exports (export multiple related components together)

```tsx
function Button({ className, variant = "default", size = "default", ...props }: ...) {
  return (
    <button
      data-slot="button"
      data-variant={variant}
      data-size={size}
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
}

export { Button, buttonVariants }
```

### Block Components (`components/blocks/`)

These are higher-level, feature-rich components sourced from external registries:

- Can include inline data/interfaces
- May contain complex layouts (grid, flex, responsive)
- Often include business logic and presentation together
- May reference placeholder images (`/placeholder.svg`)

### Custom Hooks (`hooks/`)

- Exported as named functions
- Use React hooks (useState, useEffect, etc.)
- Return simple, useful values

### Side Effects (`useEffect`)

Use `useEffect` for synchronizing with external systems:

```tsx
useEffect(() => {
  if (activePalette) {
    const root = document.documentElement
    root.style.setProperty("--preview-primary", palette.primary)
  }
}, [activePalette])
```

Always clean up state or reset values when dependencies change.

## Styling Conventions

### Tailwind CSS v4

Uses the new `@import` syntax and inline theme:

```css
@import "tailwindcss";
@import "tw-animate-css";

@theme inline {
  --color-background: var(--background);
  /* ... more theme mappings */
}
```

### Color System

- Uses OKLCH color space for consistent light/dark mode
- CSS variables defined in `app/globals.css` for both light and dark themes
- Dark mode toggled via `.dark` class on parent element

Common semantic color tokens:
- `background`, `foreground` - Base page colors
- `primary`, `secondary` - Action colors
- `muted`, `muted-foreground` - Subtle/de-emphasized text
- `accent`, `accent-foreground` - Interactive highlights
- `destructive` - Error/danger states
- `border`, `input` - Form element borders
- `card`, `popover` - Container backgrounds
- Sidebar-specific colors

### Class Naming

- Use semantic token names: `bg-background`, `text-foreground`, `border-border`
- Dark mode variants: `dark:bg-input/30`, `dark:border-input`
- Focus rings: `focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px]`
- Error states: `aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40`

## Typography

- Fonts configured in root layout: Geist Sans (default), Geist Mono
- Font variables: `--font-geist-sans`, `--font-geist-mono`
- Applied via CSS variables in Tailwind theme

## Component Registries

The project is configured with three external component registries (via `components.json`):

1. **@blocks** - https://blocks.so/r/{name}.json
2. **@commercn** - https://commercn.com/r/{name}.json
3. **@hextaui** - https://hextaui.com/r/{name}.json

Block components in `components/blocks/` are sourced from these registries.

## TypeScript Configuration

- `strict: true` enabled
- Path alias: `"@/*": ["./*"]`
- Target: ES2017
- JSX transform: `react-jsx`

## Code Style

### Prop Handling

```tsx
// Destructure className, then merge with cn()
function MyComponent({ className, ...props }: React.ComponentProps<"div">) {
  return <div className={cn("base-class", className)} {...props} />
}
```

### Icons

Use Lucide React icons, typically as SVG elements inline:

```tsx
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
  <path d="..." fill="currentColor" />
</svg>
```

### Accessibility

- Use `<span className="sr-only">` for screen-reader-only text
- Use `aria-hidden="true"` for decorative elements
- Use `role="list"` and `role="listitem"` appropriately
- Use `aria-invalid` for form validation states
- Use `aria-label` on buttons that are icon-only or have limited visual context

### Clipboard API

Use `navigator.clipboard.writeText()` for copying to clipboard:

```tsx
const handleCopy = async () => {
  try {
    await navigator.clipboard.writeText(text)
    // Show feedback
  } catch (error) {
    console.error("Failed to copy:", error)
  }
}
```

Always wrap in try/catch and provide user feedback when copying succeeds.

## Common Patterns

### Responsive Breakpoints

Mobile breakpoint defined as 768px in `use-mobile.ts` hook:

```tsx
const MOBILE_BREAKPOINT = 768
// Mobile: < 768px, Desktop: >= 768px
```

### Form Components

Use the `Field` component set from `@/components/ui/field`:

```tsx
<Field>
  <FieldLabel htmlFor="email">Email</FieldLabel>
  <Input id="email" type="email" />
  <FieldDescription>Helper text</FieldDescription>
</Field>
```

### Cards

Use the `Card` component set for container layouts:

```tsx
<Card>
  <CardHeader>
    <CardTitle>Title</CardTitle>
    <CardDescription>Description</CardDescription>
  </CardHeader>
  <CardContent>Content</CardContent>
  <CardFooter>Footer</CardFooter>
</Card>
```

## Linting

ESLint configured with:
- `eslint-config-next/core-web-vitals`
- `eslint-config-next/typescript`

Ignored directories:
- `.next/**`
- `out/**`
- `build/**`
- `next-env.d.ts`

## Testing

No test framework is currently configured. If adding tests, consider:
- Next.js recommended: Vitest + React Testing Library
- Follow existing component structure and naming conventions

## Gotchas

1. **Tailwind v4**: Uses new `@import` syntax and inline theme, not the traditional `@tailwind` directives
2. **No tests**: Project has no test files or CI configuration
3. **Bun for dependencies**: Uses `bun.lock` and `bun` commands, not npm/yarn
4. **Path aliases**: Always use `@/` prefix for internal imports, not relative paths
5. **React 19**: Using latest React version with new features available
6. **Dark mode**: Requires adding `.dark` class to parent element, not just CSS `@media (prefers-color-scheme: dark)`
7. **External registries**: Block components may be sourced from external URLs, check `components.json` for registry config
8. **Placeholder images**: Many components reference `/placeholder.svg` which should exist in `public/` directory
9. **Data attributes**: UI components use `data-slot` for styling hooks and potential selector targeting
10. **No build-time optimization**: Next.js config is empty (no custom webpack/config options)

## Adding New Components

When adding new components:

1. **UI primitives**: Place in `components/ui/` following existing patterns
2. **Feature components**: Place in `components/blocks/` or create new folder
3. **Use cva** for components with variants (see `components/ui/button.tsx`)
4. **Use cn()** for className merging in all components
5. **Use named exports** for component sets (e.g., Card, CardHeader, CardContent)
6. **Add data-slot** attributes for styling hooks
7. **Use semantic Tailwind tokens** (background, foreground, primary, etc.)
8. **Support dark mode** with `dark:` variants where needed
9. **Type props** as `React.ComponentProps<"element">` for type safety
10. **Keep components small** and composable when possible
