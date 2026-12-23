# Design System - InsurerPortal v2

**Single Source of Truth for UI/UX Consistency Across All Pages**

---

## 1. Layout & Structure

### Page Structure
```
┌─────────────────────────────────────┐
│  Filter Bar / Search Section        │
│  (Form with inputs, dropdowns)      │
├─────────────────────────────────────┤
│  Statistics Chips / Summary          │
│  (Optional - status overview)        │
├─────────────────────────────────────┤
│  Results Table / Content Area        │
│  (Scrollable, with proper spacing)   │
└─────────────────────────────────────┘
```

### Grid Layout
```css
.page {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 18px;
  max-width: 1320px;
  margin: 0 auto;
  padding: 20px;
}
```

---

## 2. Filter Bar / Form Section

### Design Rules
- **Card Container**: White background, 1px border, shadow
- **Layout**: 3-column grid for first row, flex wrap for second row
- **Gap**: 16px between elements
- **Padding**: 22px inside card

### Input Elements

#### Dropdowns (CustomSelect Component) ⭐ REQUIRED
**Use `<CustomSelect>` from `@/core/components/ui` for all dropdowns**

```jsx
// Import
import { CustomSelect, type SelectOption } from '@/core/components/ui'

// Usage
<label className={styles.field}>
  <span>Label</span>
  <CustomSelect
    options={[
      { label: 'Option 1', value: 'opt1' },
      { label: 'Option 2', value: 'opt2' }
    ]}
    value={selectedValue}
    onChange={(value) => handleChange(value)}
    placeholder="Select option"
    disabled={isLoading}
    error={!!hasError}
  />
</label>
```

**Styling Features:**
```css
height: 44px;
padding: 0 12px;
border: 1.5px solid var(--border);
border-radius: 10px;
background: #fff;
font-size: 14px;
font-weight: 500;
letter-spacing: -0.01em;

/* Hover State */
border-color: #c9c9d4;
background: #fafbfc;

/* Focus State */
border-color: var(--brand-500);
background: #f7f4ff;
box-shadow: 0 0 0 4px rgb(139 92 214 / 15%), 0 2px 8px rgb(139 92 214 / 10%);

/* Error State (when error={true}) */
border-color: #dc2626;
border-width: 1.5px;

/* Dropdown Menu (Custom) */
- Smooth fade+slide animation
- Max height 280px with scrollbar
- Professional box shadow
- Options with hover effect (light purple background)
- Selected option highlighted with purple text + gradient background
- Checkmark icon on selected
```

**Gap Optimization:**
```css
/* Options spacing - compact layout */
padding: 9px 12px;  /* Reduced for clean look */
gap: 8px;           /* Between option text and icon */
```

#### Native Dropdowns (Fallback - NOT RECOMMENDED)
Only use native `<select>` if CustomSelect cannot be used for specific cases.
Avoid mixing CustomSelect and native select in same form.

#### Date Inputs

#### Date Inputs
```css
height: 44px;
padding: 0 12px;
border: 1px solid var(--border);
border-radius: 10px;
background: #fff;
type: date (native HTML5)
icon: calendar
```

#### Text Search
```css
height: 44px;
padding: 0 12px;
border: 1px solid var(--border);
border-radius: 10px;
background: #fff;
icon: search
placeholder: "Claim no, RO, hospital code..."
```

#### Focus State
```css
border-color: var(--brand-500);
background: #f7f4ff;
box-shadow: 0 0 0 4px rgb(139 92 214 / 15%), 0 2px 8px rgb(139 92 214 / 10%);
```

#### Error State (Validation Errors)
**Show only RED BORDER on error - NO inline error text!**

```css
border-color: #dc2626;      /* Pure red */
border-width: 1.5px;        /* Thinner than other states */

/* Error message shown in Toast notification instead */
/* Use toast.error('error message') */
```

#### Placeholder State
```css
color: var(--text-faint);
opacity: 0.8;
```

#### Disabled State
```css
opacity: 0.6;
cursor: not-allowed;
```

#### Loading State
```css
/* For dropdowns loading data */
placeholder: "Loading..."
disabled: true
/* Show spinner or loading indicator inside */
```

### Buttons

#### Primary Button (Search)
```css
background: linear-gradient(135deg, var(--brand-600), #4a1f8a);
color: #fff;
padding: 0 18px;
height: 44px;
border-radius: 10px;
font-weight: 600;
box-shadow: 0 6px 16px rgb(91 44 160 / 28%);
icon: search (left side)
text: "Run Search"
```

#### Secondary Button (Download/Export)
```css
background: linear-gradient(135deg, #14a374, #0e7a57);
color: #fff;
padding: 0 18px;
height: 44px;
border-radius: 10px;
font-weight: 600;
box-shadow: 0 6px 16px rgb(19 148 107 / 26%);
icon: download (left side)
text: "Download Statement"
```

#### Hover State (All Buttons)
```css
transform: translateY(-1px);
filter: brightness(1.05);
```

### Labels
```css
font-size: 13px;
font-weight: 600;
color: var(--text);
margin-bottom: 7px;
```

---

## 3. Statistics / Summary Chips

### Chip Container
```css
display: grid;
grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
gap: 16px;
padding: 20px;
background: #fff;
border: 1px solid var(--border);
border-radius: var(--radius-lg);
```

### Individual Chip
```css
padding: 16px;
border-left: 4px solid;
border-radius: 6px;
background: color-based (light background)
display: flex;
align-items: center;
gap: 12px;
icon: (left side, 24px)
title: (font-weight: 600, color: dark)
value: (font-size: 24px, font-weight: 700, color: brand)
```

### Status Colors
- **Total**: Purple / Brand color
- **Settled**: Green (#0f7a52 / #e2f6ec)
- **Pending**: Orange (#8a5a00 / #fff3cf)
- **Query/Rejected**: Red (#b42535 / #fde4e7)

---

## 4. Results Table

### Table Container
```css
.wrap {
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
  background: #fff;
  box-shadow: var(--shadow-sm);
  overflow: hidden;
}

.scroll {
  overflow-x: auto;
  min-width: 1040px;
}
```

### Table Styling
```css
.table {
  width: 100%;
  border-collapse: collapse;
  font-size: 14px;
}

th {
  padding: 12px 16px;
  border-bottom: 1px solid var(--border);
  font-size: 11.5px;
  font-weight: 700;
  letter-spacing: 0.5px;
  text-align: left;
  text-transform: uppercase;
  color: var(--text-muted);
  background: #fbfbfe;
}

td {
  padding: 14px 16px;
  border-bottom: 1px solid #eef0f6;
  vertical-align: middle;
}

tbody tr:not(.segment):hover {
  background: #faf8ff;
}
```

### Status Badges
```css
.pill {
  display: inline-block;
  padding: 4px 11px;
  border-radius: 999px;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.3px;
  text-transform: uppercase;
}

.settled { color: #0f7a52; background: #e2f6ec; }
.pending { color: #8a5a00; background: #fff3cf; }
.query { color: #3b5bd9; background: #e8edff; }
.rejected { color: #b42535; background: #fde4e7; }
```

### Action Buttons (In Table)
```css
.action {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 32px;
  padding: 0 10px;
  border: 1px solid var(--border);
  border-radius: 8px;
  background: #fff;
  font-size: 12.5px;
  font-weight: 600;
  color: var(--text-muted);
}

.action:hover {
  border-color: var(--brand-500);
  color: var(--brand-600);
}
```

### Special Columns
```css
.mono {
  font-family: Consolas, 'Courier New', monospace;
  font-size: 13px;
  color: var(--brand-700);
}

.code {
  display: inline-block;
  padding: 3px 9px;
  border-radius: 6px;
  font-size: 12.5px;
  font-weight: 600;
  color: #3b5bd9;
  background: #eef1ff;
}

.strong {
  font-weight: 600;
}

.company {
  max-width: 220px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.muted {
  color: var(--text-muted);
  white-space: nowrap;
}

.right {
  text-align: right !important;
}
```

### Empty State
```css
.empty {
  padding: 28px;
  text-align: center;
  color: var(--text-muted);
  min-height: 300px;
  display: flex;
  align-items: center;
  justify-content: center;
}
```

---

## 4A. Toast Notifications (Global) ⭐ NEW

**Professional, Attractive Toast System for Errors, Warnings, Success & Info Messages**

### Setup
Toast is already wrapped at root level in `src/app/App.tsx` - no setup needed!

### Usage
```jsx
// Import the hook in any component
import { useToast } from '@/core/toast'

export function MyComponent() {
  const toast = useToast()

  const handleSuccess = () => {
    toast.success('Action completed successfully!', 'Success Title')
  }

  const handleError = () => {
    toast.error('Something went wrong', 'Error Occurred')
  }

  const handleWarning = () => {
    toast.warning('Please check your input', 'Warning')
  }

  const handleInfo = () => {
    toast.info('Here is some information', 'Notice')
  }

  return (
    <>
      <button onClick={handleSuccess}>Show Success</button>
      <button onClick={handleError}>Show Error</button>
      <button onClick={handleWarning}>Show Warning</button>
      <button onClick={handleInfo}>Show Info</button>
    </>
  )
}
```

### Available Methods
```typescript
// All methods accept (message, title?)
toast.success(message: string, title?: string)
toast.error(message: string, title?: string)
toast.warning(message: string, title?: string)
toast.info(message: string, title?: string)
toast.dismiss(id: string) // Manual dismiss if needed
```

### Visual Design

#### Success Toast
```css
background: linear-gradient(135deg, #f0fdf4 0%, #f9fdf7 100%);
border-color: #d1fae5;
accent-bar: #0f7a52;
icon-background: #e2f6ec;
progress-bar: #0f7a52;
auto-dismiss: 3500ms;
```

#### Error Toast
```css
background: linear-gradient(135deg, #fef2f2 0%, #fdf8f7 100%);
border-color: #fecaca;
accent-bar: #b42535;
icon-background: #fde4e7;
progress-bar: #b42535;
auto-dismiss: 5500ms;
```

#### Warning Toast
```css
background: linear-gradient(135deg, #fffbeb 0%, #fef9e7 100%);
border-color: #fde68a;
accent-bar: #c17f00;
icon-background: #fff3cf;
progress-bar: #c17f00;
auto-dismiss: 4500ms;
```

#### Info Toast
```css
background: linear-gradient(135deg, #f3f0ff 0%, #faf8ff 100%);
border-color: #e9d5ff;
accent-bar: var(--brand-600);
icon-background: var(--brand-100);
progress-bar: var(--brand-600);
auto-dismiss: 4000ms;
```

### Features
✅ **Smart Deduplication**: Same message clicked multiple times only refreshes toast (no stack)  
✅ **Pausable Timer**: Hover to pause auto-dismiss, leave to resume  
✅ **Progress Bar**: Shows remaining time with animated shrink  
✅ **Max 4 Toasts**: Newest toasts appear on top  
✅ **Smooth Animations**: Slide-in from right, smooth slide-out  
✅ **Responsive**: Works on mobile with adjusted positioning  
✅ **Accessible**: ARIA labels, semantic HTML  
✅ **Professional**: Modern gradient backgrounds, clean typography  

### Best Practices
1. Use for validation errors - show in toast
2. Use for success confirmations after actions
3. Use for warnings before important actions
4. Use for info messages that don't need user action
5. Keep messages concise (max 2-3 lines)
6. Always provide context in title + message

---

## 5. Typography

### Font Family
```css
Primary: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif
Monospace: Consolas, 'Courier New', monospace
```

### Font Sizes
```
Page Title:     24px | font-weight: 700
Section Title:  18px | font-weight: 700
Label:          13px | font-weight: 600
Body Text:      14px | font-weight: 400
Small Text:     12px | font-weight: 400
Tiny Text:      11.5px | font-weight: 700 (table headers)
Badge Text:     12px | font-weight: 700
```

---

## 6. Colors

### Primary Brand
```
Primary:       var(--brand-600) = #5b2ca0
Primary Dark:  #4a1f8a
Primary Light: #eef1ff
```

### Status Colors
```
Success:   #14a374 (Settled/Approved)
Warning:   #8a5a00 (Pending/Query)
Error:     #b42535 (Rejected)
Info:      #3b5bd9 (Query)
```

### Neutral
```
Text:          #1a1a1a
Text Muted:    #666666
Text Faint:    #999999
Border:        #d4d4d4
Background:    #ffffff
Background Alt: #fbfbfe
Shadow:        rgba(0,0,0,0.08)
```

---

## 7. Spacing & Gaps

```css
Page Padding:        20px
Card Padding:        22px
Section Gap:         18px
Row Gap:             16px
Element Gap:         12px
Icon Gap:            6-10px
Vertical Margin:     20px
```

---

## 8. Responsive Breakpoints

```css
Mobile:      max-width: 640px
Tablet:      max-width: 1024px
Desktop:     1024px+

@media (max-width: 1000px) {
  .row,
  .rowBottom {
    grid-template-columns: 1fr;
  }
  .actions {
    flex-wrap: wrap;
  }
}

@media (max-width: 768px) {
  .table {
    font-size: 12px;
  }
  .company {
    max-width: 100px;
  }
}
```

---

## 9. Component Checklist for All Pages ⭐ UPDATED

Before building any new page, ensure it has:

### Filter/Search Section
- [ ] **CustomSelect component for ALL dropdowns** (not native select!)
- [ ] 3-column grid for first row
- [ ] Proper field labels (13px, font-weight: 600)
- [ ] Error state = RED BORDER ONLY (1.5px border-width)
- [ ] Focus state with purple border + light background
- [ ] Loading states for cascading dropdowns
- [ ] Primary button "Run Search"
- [ ] Secondary button "Download/Export"
- [ ] Proper spacing and gaps (16px)
- [ ] Hover effects on all inputs

### Input Styling Rules
- [ ] Height: 44px (consistent across all inputs)
- [ ] Padding: 0 12px
- [ ] Border: 1.5px solid var(--border)
- [ ] Border-radius: 10px
- [ ] Font-size: 14px, font-weight: 500
- [ ] Letter-spacing: -0.01em
- [ ] NO inline error messages below inputs
- [ ] Errors shown in Toast notifications instead
- [ ] Placeholder text: var(--text-faint)

### Error Handling
- [ ] Validation errors = RED BORDER (not text)
- [ ] Use `toast.error('message', 'Title')` for error display
- [ ] Form validation happens before API call
- [ ] Server errors also shown in toast notifications
- [ ] Empty state toast: `toast.info('No records found...')`

### Toast Notifications
- [ ] Success action → `toast.success('Done!', 'Success')`
- [ ] Error action → `toast.error('Failed', 'Error')`
- [ ] Validation error → `toast.warning('Fix inputs', 'Warning')`
- [ ] Info messages → `toast.info('Notice', 'Info')`
- [ ] Import: `import { useToast } from '@/core/toast'`
- [ ] NO multiple toasts for same message (auto-deduplicated)

### Results Section
- [ ] Statistics chips showing totals (optional but recommended)
- [ ] Results table with:
  - [ ] Sticky header
  - [ ] Proper column alignment
  - [ ] Status badges with colors
  - [ ] Action buttons
  - [ ] Empty state message (shown as toast too)
  - [ ] Hover effects (light purple background)

### Styling
- [ ] Same card styles (padding: 22px, gap: 16px)
- [ ] Same button gradients
- [ ] Same hover states (transform + brightness)
- [ ] Same color scheme
- [ ] Same typography
- [ ] Mobile responsive (@media max-width: 1000px)

---

## 10. Example Pages Using This System

✅ **Claims Status** - Full implementation  
✅ **Pre-Auth Status** - Full implementation (Pre-Auth specific table)

---

## 10A. Import Statements for New Pages ⭐ REQUIRED

```jsx
// Always import these in your page components:
import { CustomSelect } from '@/core/components/ui'
import { useToast } from '@/core/toast'

// Example page structure:
import { useState } from 'react'
import { CustomSelect } from '@/core/components/ui'
import { useToast } from '@/core/toast'
import styles from './MyPage.module.css'

export function MyPage() {
  const toast = useToast()
  const [filters, setFilters] = useState({ company: '', office: '' })
  const [errors, setErrors] = useState({})

  const handleSearch = () => {
    // Validate
    if (!filters.company) {
      setErrors({ company: true })
      toast.warning('Please select a company', 'Incomplete')
      return
    }
    
    // Show success
    toast.success('Search executed', 'Success')
  }

  return (
    <div className={styles.page}>
      {/* Filter Bar */}
      <form className={styles.card}>
        <label className={`${styles.field} ${errors.company ? styles.error : ''}`}>
          <span>Company</span>
          <CustomSelect
            options={companyOptions}
            value={filters.company}
            onChange={(v) => setFilters({ ...filters, company: v })}
            placeholder="Select Company"
            error={!!errors.company}
          />
        </label>
      </form>
    </div>
  )
}
```

---

## 11. Future Pages Template

```jsx
// Every new page should follow this structure:

export function NewPage() {
  const [query, setQuery] = useState('')
  const rows = useMemo(() => { /* filtering logic */ }, [query])

  return (
    <div className={styles.page}>
      {/* Filter Bar */}
      <FilterBar query={query} onQueryChange={setQuery} />
      
      {/* Stats Chips (optional) */}
      <StatChips rows={rows} />
      
      {/* Results Table */}
      <Table rows={rows} />
    </div>
  )
}
```

---

## 12. CSS Module Template

Every component should have its `.module.css` file with:
- Card/Container styles
- Row/Grid layouts
- Input/Button styles
- Table styles
- Status color classes
- Responsive media queries

---

---

## 13. Component Library Reference ⭐ LATEST

### Core UI Components Available

#### CustomSelect (Dropdowns)
```
Location: src/core/components/ui/CustomSelect.tsx
Import: import { CustomSelect } from '@/core/components/ui'
Props: options, value, onChange, placeholder, disabled, error
Features: Auto-deduplicated click, smooth animations, responsive
Styling: See Section 2 "Dropdowns (CustomSelect Component)"
```

#### Toast Notifications
```
Location: src/core/toast/
Import: import { useToast } from '@/core/toast'
Methods: .success(), .error(), .warning(), .info(), .dismiss()
Features: Gradient backgrounds, smart deduplication, pausable timer
Setup: Already wrapped in root App.tsx - just use the hook!
```

#### Icon Component
```
Location: src/core/components/ui/Icon.tsx
Import: import { Icon } from '@/core/components/ui'
Available: check, alert, search, download, close, info, calendar, menu, up, down, etc.
Props: name, size (default 20)
```

---

## 14. What NOT to Do ⚠️

❌ Do NOT use native HTML `<select>` - use CustomSelect instead  
❌ Do NOT show error messages inline below inputs - use Toast  
❌ Do NOT create custom dropdown components - reuse CustomSelect  
❌ Do NOT hardcode colors - use CSS variables (var(--brand-600))  
❌ Do NOT ignore error states - always show red border  
❌ Do NOT create multiple toasts for same message - auto-deduplicated  
❌ Do NOT forget loading states for async dropdowns  
❌ Do NOT mix native select and CustomSelect in same form  

---

## 14A. Visual Polish Rules — Avoid the "AI-Generated" Look ⭐ CRITICAL

**Problem:** AI-written CSS tends to add decorative noise that a real designer wouldn't —
random gradients, stacked shadows, bouncy hover transforms — that don't match the rest
of the app and make a page feel "off" even when no one can say exactly why.
**Every page, every component, must follow these rules.**

### Colors — Always use design tokens, never invented hex values
```css
/* ❌ WRONG - random hex color not in the palette */
background: #7c3aed;
background: linear-gradient(135deg, #c938d7 0%, #8b2d8b 100%);
color: #ec4899;

/* ✅ RIGHT - use existing CSS variables from global.css */
background: var(--brand-500);
background: var(--brand-600);
color: var(--text-muted);
```
Only the brand palette (`--brand-50` → `--brand-900`), `--success`, `--warning`,
`--danger`, `--accent`, and the neutral tokens (`--text`, `--border`, `--surface`,
`--background`) may be used. If a new color is genuinely needed, add it to
`global.css` as a variable first — never hardcode a one-off hex value in a component.

### Gradients — Use sparingly, only where already established
- Gradients are **only** used for: Primary/Secondary action buttons (Section 2) and
  Toast backgrounds (Section 4A). These are already defined — reuse them exactly.
- Do **NOT** add a gradient to buttons, badges, avatars, cards, icons, or sidebar
  elements just to make them "pop." Flat colors from the token list above are correct
  for everything else (active nav states, avatars, badges, icon backgrounds).

### Shadows — One shadow per element, use the shared tokens
```css
/* ❌ WRONG - stacked/invented shadows */
box-shadow: inset 0 1px 0 rgb(255 255 255 / 18%);
box-shadow: 0 4px 12px rgb(139 92 246 / 22%);   /* duplicate property = dead code bug */
box-shadow: 0 8px 16px rgba(124, 58, 237, 0.25), 0 0 0 3px rgba(139, 92, 246, 0.15);

/* ✅ RIGHT - one of the three shared shadow tokens */
box-shadow: var(--shadow-sm);   /* cards, inputs */
box-shadow: var(--shadow-md);   /* raised elements */
box-shadow: var(--shadow-lg);   /* dropdowns, modals, popovers */
```
A plain icon button, logo wrapper, or avatar does **not** need a shadow at all —
only add one if the element floats above content (dropdown, modal, popover).

### Transitions & Hover — Keep it simple
```css
/* ❌ WRONG - exaggerated easing + lift on every hover */
transition: all 0.2s cubic-bezier(0.16, 1, 0.3, 1);
transform: translateY(-2px);   /* on a bell icon, badge, or button that isn't a "card" */

/* ✅ RIGHT - simple, named properties, linear/ease timing */
transition: background 0.15s, color 0.15s, border-color 0.15s;
```
Only cards/table rows that are meant to feel "liftable" (e.g. a clickable stat card)
may use a subtle `transform: translateY(-1px)` with `var(--shadow-md)` on hover —
never on icon buttons, badges, or nav items.

### Effects to avoid entirely
- `backdrop-filter: blur(...)` on an element with a solid/opaque background — it does
  nothing and is a telltale AI pattern. Only use it on a genuinely translucent surface.
- Padding/size shifting on hover (e.g. `padding-left` increasing on hover) — causes
  layout jank. Change color/background only.
- Pulsing/bouncing animations on static UI (badges, icons) unless it signals a real
  live/urgent state (e.g. an actual unread-count badge may pulse once, briefly — not
  forever on an infinite loop).

### Before committing any CSS
- [ ] No hardcoded hex colors outside `global.css` — all colors are `var(--...)`
- [ ] No duplicate CSS properties in the same rule (check for a second `box-shadow`,
      `background`, etc. silently overriding the first — this is a bug, not a style)
- [ ] No gradient unless it's a button or toast (already established patterns)
- [ ] Shadows use `var(--shadow-sm/md/lg)`, never custom `rgba(...)` stacks
- [ ] Transitions list specific properties, not `all`
- [ ] No unused/dead CSS classes left behind after a JSX element is removed

---

## 15. File Structure for New Pages

```
src/features/[module]/
├── pages/
│   └── MyPage.tsx                 (Main component)
│   └── MyPage.module.css          (Styles)
├── components/
│   ├── MyFilterBar.tsx            (Filter form)
│   ├── MyFilterBar.module.css
│   ├── MyStatChips.tsx            (Statistics)
│   ├── MyStatChips.module.css
│   ├── MyTable.tsx                (Results table)
│   └── MyTable.module.css
├── types/
│   └── myModule.ts                (TypeScript interfaces)
└── hooks/
    └── useMySearch.ts             (State & validation)
```

---

**This Design System is your SINGLE SOURCE OF TRUTH for UI consistency.**

✅ **CustomSelect** for all dropdowns - polished, attractive  
✅ **Toast notifications** for all messages - professional, smart  
✅ **Error states** = Red border + Toast - clean, modern  
✅ **Same styling** everywhere - professional appearance  
✅ **Responsive design** - works on all screens  
✅ **Accessible** - ARIA labels, semantic HTML  

**Before building ANY new page or component, READ THIS DOCUMENT!**

**Follow these rules for every single page. No exceptions. 🎯**
