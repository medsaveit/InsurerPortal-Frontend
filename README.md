# Frontend UI Patterns

Ye file claims/status page se nikle UI patterns document karti hai. Har naya page
isi pattern, font, icon, text aur input style ko follow karega. Naya style banane se
pehle yahan check karein.

Source of truth:
- Tokens: `src/styles/global.css`
- Icons: `src/core/components/ui/Icon.tsx`
- Reference page: `src/features/claims/pages/ClaimStatusPage.tsx`

---

## 1. Font

- Font: Inter (`@fontsource-variable/inter`, `main.tsx` mein import, local bundle, koi external request nahi).
- Global token: `var(--font)` = `'Inter Variable', Inter, system-ui, -apple-system, 'Segoe UI', Arial, sans-serif`.
- Har page, sidebar aur login `var(--font)` use karte hain. Kisi component mein font-family hardcode na karein.
- Base: `body` 15px, line-height 1.5, antialiased.

## 2. Colors and tokens

Hamesha CSS variables use karein, hex direct na likhein (jab tak token na ho).

| Token | Use |
|---|---|
| `--brand-900` to `--brand-50` | Purple palette (sidebar, primary button, active states) |
| `--accent`, `--success` | Settled, success, export |
| `--warning` | Pending |
| `--danger` | Rejected, error |
| `--text` | Main text |
| `--text-muted` | Labels aur secondary text |
| `--text-faint` | Placeholder, hint |
| `--border` | Card, input, table ki borders |
| `--background` | Page canvas |
| `--surface` | Card background |

Radius: `--radius-sm` 8px, `--radius-md` 12px, `--radius-lg` 16px.
Shadow: `--shadow-sm` cards ke liye, `--shadow-md` dropdowns ke liye.

## 3. Text

| Element | Size | Weight | Color |
|---|---|---|---|
| Page title | 15px (header breadcrumb) | 600 | `#0f172a` |
| Card heading | 16-17px | 600 | `var(--text)` |
| Field label | 13px | 600 | `var(--text)` |
| Button | 14px | 600 | `#fff` |
| Table header | 12px | 600 | `var(--text-muted)` |
| Table body | 13px | 400-500 | `var(--text)` |
| Stat number | 24px | 700 | Chip ka color |
| Helper / muted | 12-13px | 400 | `var(--text-muted)` |

Numbers aur amounts ke liye `font-variant-numeric: tabular-nums`.

## 4. Icons

- Sirf `Icon` component use karein (`@/core/components/ui`). Naye SVG inline na likhein.
- Naya icon chahiye to `Icon.tsx` ke `icons` map mein path add karein.
- Available names: `shield, user, lock, eye, eyeOff, refresh, home, policy, preauth, claim,
  audit, hospital, approval, contact, mis, password, logout, bell, search, menu, up, down,
  check, alert, download, database, chart, file, calendar, arrowRight, sparkle`.
- Sizes: dropdown arrow 16px, search aur calendar 17px, download 17px, bell 18-19px.
- Stroke: 1.5-2 (default `strokeWidth`).

## 5. Inputs and selects

Claims/status ka `ClaimFilterBar` pattern:

- Field wrapper: `.field` (`display: grid; gap: 7px; min-width: 0`), label ek `<span>` mein.
- Control box: `.input` ya `.select` class.
  - Height 44px, padding `0 12px`, border `1px solid var(--border)`, radius 10px, background `#fff`.
  - Focus: `border-color: var(--brand-500)` + `box-shadow: 0 0 0 4px rgb(139 92 214 / 12%)`
    (`:focus-within` par, ya native input par).
- Native `<select>`: `appearance: none`, `border: 0`, transparent background, color `var(--text)`.
  Dropdown arrow `Icon name="down"` 16px ke saath, `pointer-events: none`.
- Text input: `border: 0; outline: 0; background: transparent`. Placeholder color `var(--text-faint)`.
- Grid: 3 columns, 16px gap (`.row`). Phone/small screen par 1 column (max-width 1000px).
- Date range, search, aur dropdowns isi box mein rehte hain, icon left/right mein.

## 6. Buttons

- Primary: `.primary` — gradient `linear-gradient(135deg, var(--brand-600), #4a1f8a)`,
  shadow `0 6px 16px rgb(91 44 160 / 28%)`, height 44px, padding `0 18px`, radius 10px, 14px/600.
- Success (download, export): `.success` — gradient `#14a374 -> #0e7a57`.
- Hover: `translateY(-1px)` + `filter: brightness(1.05)`.
- Icon button (table actions, sidebar toggle): 34-36px square, radius 8-9px, border `#e2e8f0`.
- Har button par `:focus-visible` outline (global.css mein defined).

## 7. Cards and layout

- Card: `border: 1px solid var(--border); border-radius: var(--radius-lg); background: #fff; box-shadow: var(--shadow-sm); padding: 22px; gap: 16px`.
- Page wrapper: `display: grid; gap: 16px` (claims page `ClaimStatusPage.module.css`).
- Page padding: `main` par 24px (desktop), 18px 16px (mobile). Page ke andar extra padding nahi.
- Stat chips: 4 columns, 14px gap, radius 12px. Tint classes: `.purple`, `.green`, `.amber`, `.red`.

## 8. Tables

- Table ke upar `.wrap` aur `.scroll` (horizontal scroll), `.table` full width.
- Group rows (Retail, Group claims): `.segment` class, uppercase label, light background.
- Row hover: `.table tbody tr:not(.segment):hover`.
- Numbers `.right` aligned aur `tabular-nums`. Codes `.mono` ya `.code` (blue pill).
- Status pills: `.pill` (12px, 700, uppercase, radius 999px) + status class.
  Settled green (`#0f7a52` on `#e2f6ec`), Pending amber (`#8a5a00` on `#fff3cf`),
  Query blue (`#3b5bd9` on `#e8edff`), Rejected red (`#b42535` on `#fde4e7`).
- Empty state: `.empty` class.

## 9. Sidebar and header

- Sidebar: `#2d0a50` solid background, 232px, sticky. Nav row 36px, radius 10px.
  Active item: `linear-gradient(135deg, #7c3aed, #9f67ff)` + inset highlight.
- Header: 56px, white, border-bottom `#e5e7eb`, padding `0 20px`.
  Breadcrumb 15px/600. Bell 36px. Avatar ring pink gradient.
- Sidebar user card: glass fill, lavender hairline border, 34px circle, 28px logout button.

## 10. Rules

- Har component ka CSS Module alag file mein (`Name.module.css`). Inline style nahi.
- Colors aur sizes tokens se. Naya token zaroorat ho to `global.css` mein add karein.
- Feature ke andar import sirf `index.ts` se.
- Naya page banane se pehle claims/status page ko reference ki tarah kholein.
