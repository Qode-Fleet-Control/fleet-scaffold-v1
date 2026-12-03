# DESIGN.md: how screens in this app are built

This app ships a complete design kit: every shadcn/ui component, an app shell, colour
tokens with light and dark mode, and example pages. **Build every screen from it.** Do not
hand-write a component the kit already has, and do not invent colours, spacing or fonts.

The web app lives in `apps/web`. Paths below are relative to `apps/web/src`.

## 1. Start from an example page

Run `npm run dev` and open the **Examples (dev only)** group in the sidebar. Each page is
a pattern to copy. They are left out of production builds.

| You are building | Copy | Pattern |
|---|---|---|
| A list of records | `examples/ListExample.tsx` | Header + one primary action, search/filter toolbar, Table in a Card, row action menu |
| One record | `examples/DetailExample.tsx` | Breadcrumb, header with actions, label/value facts in Cards, 2/3 + 1/3 columns |
| Create / edit | `examples/FormExample.tsx` | zod schema + react-hook-form + `Field`; errors under each field; toast on success |
| Settings | `examples/SettingsExample.tsx` | Tabs, one Card per group, Switch rows, Save per Card |
| An overview | `examples/DashboardExample.tsx` | Stat cards (figure + change), one chart, one short table |
| Sign in / sign up | `examples/LoginExample.tsx` | Centred Card outside the app shell |

Every page that loads data shows **loading, empty and error** states. Use
`LoadingState`, `EmptyState`, `ErrorState` from `components/app-shell/states.tsx`. See them
live with `/examples/list?state=loading`, `?state=empty`, `?state=error`.

## 2. App shell

- Every signed-in page renders inside `AppLayout` (sidebar + top bar). Do not build another.
- Add a page: add its route in `App.tsx` **and** its sidebar entry in `config/site.ts`.
- Each page starts with `PageHeader` (title, one-line description, actions on the right).
  At most one primary (filled) button per page header; the rest are `variant="outline"`.
- The app's name is `site.name` in `config/site.ts`. Change it there, nowhere else.

## 3. Components

All of `components/ui/*` is installed (about 60 components). Import, never re-create:
`import { Button } from "@/components/ui/button"`.

| Need | Use |
|---|---|
| Action | `Button` (`default` = primary, `outline`, `ghost`, `destructive`, `link`) |
| Text input / long text | `Input`, `InputGroup` (with icon), `Textarea` |
| Choice | `Select` (5+ options), `RadioGroup` (2 to 4), `Checkbox`, `Switch` (on/off setting), `Combobox` (searchable) |
| Form layout | `Field`, `FieldLabel`, `FieldDescription`, `FieldError`, `FieldGroup`, `FieldSet` |
| Tabular data | `Table` inside `Card className="py-0"`; numbers right-aligned with `tabular-nums` |
| Status / tag | `Badge` (see `examples/status-badge.tsx` for status colours) |
| Confirm a destructive action | `AlertDialog` |
| Edit in place / side panel | `Dialog` (short), `Sheet` (long), `Drawer` (phone) |
| Menus | `DropdownMenu` (row actions), `Command` (command palette) |
| Feedback | `toast` from `sonner` (success, error), `Alert` (inline, persistent) |
| Loading | `Skeleton` for content, `Spinner` inside a busy button |
| Charts | `ChartContainer` + recharts; colours from `var(--chart-1..5)` |
| Empty screen | `Empty` (via `EmptyState`) |
| Icons | `lucide-react` only |

The kit is complete because installs are not available to agents: you cannot run
`npx shadcn add` or `npm install`. If something is truly missing, compose it from these
parts and say so in your report.

## 4. Colour, type and spacing

- **Colours come from tokens only**: `bg-background`, `bg-card`, `bg-muted`, `text-foreground`,
  `text-muted-foreground`, `bg-primary`, `text-primary-foreground`, `border-border`,
  `text-destructive`, `text-success`, `text-warning`, `bg-accent`. Never write `#hex`,
  `rgb()`, `oklch()` or palette classes like `bg-blue-500` / `text-gray-600` in a screen.
  Tokens are defined in `styles/tokens.css`; add one there if you genuinely need it.
- **The brand colour** is one line in `index.css`: `@import "./styles/presets/neutral.css"`.
  Swap it for `blue.css`, `green.css` or `orange.css` (or a new preset) to restyle the app.
- **Dark mode** works automatically when you use tokens. Check both modes (the sun/moon
  button in the top bar).
- **Type scale**: page title `text-2xl font-semibold tracking-tight`; card title via
  `CardTitle`; body `text-sm` or default; secondary text `text-muted-foreground`.
  No other font sizes for headings.
- **Spacing**: Tailwind's scale only (`gap-2/4/6`, `p-4/6`, `space-y-*`). No arbitrary
  values like `p-[13px]` or `mt-[27px]`. Sections on a page are `gap-4` or `gap-6` apart.
- **Radius and shadow** come from the components. Don't add `rounded-*` or `shadow-*` to them.

## 5. Layout and responsiveness

- Design for 390 px wide first, then `sm:` / `md:` / `lg:`. Nothing may scroll sideways
  except a wide table inside its Card.
- Grids collapse to one column on a phone: `grid gap-4 sm:grid-cols-2 lg:grid-cols-3`.
- Hide low-priority table columns on small screens (`hidden md:table-cell`), never squeeze.
- Page content width is set by `AppLayout` (`max-w-6xl`). Forms sit in `max-w-2xl`.

## 6. Accessibility

- Every input has a visible `FieldLabel` with `htmlFor` (placeholder is not a label).
- Icon-only buttons have `aria-label`.
- Invalid fields set `aria-invalid` and show a `FieldError` message.
- Use the right element: `Link` / `<a>` to navigate, `Button` to act.

## 7. Before you report a UI task done

1. Typecheck passes.
2. The screen uses only kit components and tokens (no raw colours, no hand-made buttons).
3. Loading, empty and error states exist for every data request.
4. It reads well at 390 px and at 1280 px, in light and dark mode.
