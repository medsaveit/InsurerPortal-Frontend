# InsurerPortal Frontend: Architecture

Ye document React app ka structure aur rules batata hai. Koi code yahan nahi hai.

---

## 1. Stack

| Kaam | Choice | Kyun |
|---|---|---|
| Build tool | Vite | Tez dev server, simple config |
| Language | TypeScript (strict mode) | API ke types galti pakadne ke liye |
| UI framework | React | Brief ke hisaab se |
| Routing | React Router | Standard, aur ek hi jagah par saare routes |
| Server data | TanStack Query | Cache, loading aur error state ek jagah |
| Forms | React Hook Form + Zod | Validation ek schema se |
| UI components | Ant Design (confirm karna hai) | MIS tables aur forms ke liye achha |
| Tests | Vitest + React Testing Library | Vite ke saath seedha chalta hai |

---

## 2. Folder structure

```
Frontend/
├── public/                    static files (favicon)
└── src/
    ├── app/                   app ka shell, kuch bhi feature-specific nahi
    │   ├── App.tsx            root component, providers
    │   ├── router/            saare routes ek file mein (index.tsx) + ComingSoon, ProtectedRoute
    │   └── layouts/           MainLayout (sidebar + header + content), menu.ts (sidebar data)
    │
    ├── features/              ek folder = ek business module
    │   ├── auth/              login, captcha, auth context
    │   ├── dashboard/         dashboard page
    │   └── claims/            claim status page, table, filter bar, mock data
    │
    ├── core/                  sab features use kar sakte hain
    │   ├── api/               httpClient, endpoints (saare URLs ek jagah), ApiError
    │   ├── config/            env (VITE_API_BASE_URL)
    │   ├── hooks/             useIsMobile (screen size)
    │   ├── components/ui/     Icon component
    │   ├── styles/            global.css, theme tokens
    │   └── assets/            images jo code se import hote hain (logo)
    │
    └── main.tsx               entry point
```

### Ek feature ke andar

```
features/claims/
├── ClaimStatusPage.tsx        screen
├── ClaimStatusPage.module.css
├── ClaimsTable.tsx            is feature ke components
├── ClaimFilterBar.tsx
├── data.ts                    mock data aur types
└── index.ts                   bahar ke liye public exports (sirf yahi import hota hai)
```

Nayi API call ka order: `core/api/endpoints.ts` mein URL, phir feature ke andar call. Feature ko bahar se sirf `index.ts` ke zariye import karein.

Import hamesha `@/` alias se: `@/features/claims`, `@/core/api`, `@/core/config/env`.
## 3. Dependency rules

```
app  ──►  features  ──►  core
                         ▲
app  ──────────────►─────┘
```

1. `core` kisi bhi feature ko import nahi karega.
2. Ek feature doosre feature ke andar ki file import nahi karega. Sirf `index.ts` se import hoga. Agar do features ko kuch share karna hai, to wo `core` mein jaayega.
3. `app` sab kuch wire karta hai: routes, providers, layout.
4. Components API ko directly call nahi karenge. Hamesha hook ke through.

---

## 4. Data flow

```
Page  →  Hook (TanStack Query)  →  API function  →  HTTP client  →  Backend
```

- **API functions** (`features/<x>/api/`): sirf HTTP call, koi UI logic nahi. Return type ek typed model hoga.
- **Hooks** (`features/<x>/hooks/`): loading, error, cache, refetch handle karte hain.
- **Pages**: hook se data lete hain aur components ko dete hain. Pages mein fetch nahi.
- **Shared HTTP client**: base URL, token header, aur backend ke ProblemDetails error ko ek jaisa format mein badalta hai.

---

## 5. Routing

- Har module ka route base path hoga, jaise `/claims`, `/pre-auth`, `/agents`.
- Purane `iframe` wala system band hoga. Har page ka apna URL hoga, taaki refresh aur bookmark kaam karein.
- Routes ek hi jagah (`app/router`) mein define honge. Har feature apne routes ka object export karega, aur `app` unhe jodega.
- Purane WebForms URL aur naye route ka mapping ek table mein rakho (docs mein). Jaise `InsurerPages/ClaimStatus.aspx` → `/claims/status`.

---

## 6. Auth aur portal

- Login ke baad backend se current user aata hai (`/me`): login id, group, portal, aur allowed menu items.
- Access token memory mein rakho, localStorage mein nahi (XSS se bachav).
- Refresh token httpOnly cookie mein (backend set karega).
- Route guard: user login na ho to login page par, aur portal ke bahar ka route ho to "access denied".
- Sidebar menu **backend se aayega**, code mein hardcoded nahi. Ye purane `Site.master.cs` ke 80+ hardcoded emails ko replace karta hai.
- Har portal (Insurer, Agent, DO, MP Power, LIC) ka apna layout ho sakta hai, lekin ek hi shell component se banega.

---

## 7. Layout aur UI

- `app/layout`: header, sidebar, content area. Sab portals isi se banenge.
- Sidebar items ek config se map honge (label, icon, route, permission key).
- Styling: CSS Modules har component ke saath. Inline styles nahi. Global tokens sirf `core/styles` mein.
- Tables (MIS pages) ke liye ek shared table wrapper: pagination, sorting, loading, empty state ek jaisa.
- Dates aur amounts sirf `core/lib` (jab banega) ke formatters se dikhenge, taaki format ek jaisa rahe (purane page wali rounding aur date format ke saath match karna).

---

## 8. Error aur loading

- Har data-dependent page ke teen states honge: loading, error, empty. Teeno ka UI ek jaisa.
- Backend ka ProblemDetails `title` aur `detail` user ko dikhega. 500 par generic message.
- Form validation server ke `errors` field se bhi map hogi.
- Global error boundary app level par, taaki crash poore app ko na tode.

---

## 9. Naming

| Cheez | Convention | Example |
|---|---|---|
| Component file | PascalCase | `ClaimStatusTable.tsx` |
| Page | `<Name>Page.tsx` | `ClaimStatusPage.tsx` |
| Hook | `use<Name>.ts` | `useClaimStatus.ts` |
| API file | `<feature>Api.ts` | `claimsApi.ts` |
| Type/interface | PascalCase, no `I` prefix | `ClaimStatus` |
| Folder | kebab-case | `pre-auth`, `direct-office` |
| Route | kebab-case | `/pre-auth/status` |
| Env variable | `VITE_` prefix | `VITE_API_BASE_URL` |

---

## 10. Testing

- **Unit:** formatters, pure functions (`core/lib` (jab banega)).
- **Hook tests:** TanStack Query hooks, mock API ke saath.
- **Component tests:** RTL se, user ki nazar se (label, text), implementation details se nahi.
- **Page tests:** jab page ke saath routing aur data dono ho.
- **E2E (baad mein):** login aur har module ka main flow Playwright se.
- Har migrated page ke liye purane page ke output se compare ka checklist PR mein.

---

## 11. Config

- Sirf `VITE_*` variables frontend mein dikhte hain. Secrets frontend mein kabhi nahi.
- `core/config/env.ts` mein env read karo, aur ek jagah validate karo.
- Alag environments: `.env.development`, `.env.production`. Dono repo mein, lekin sirf non-secret values.

---

## 12. Jo kabhi nahi karna

- Components mein direct `fetch` ya `axios` call.
- Ek feature ki file ko doosre feature se direct import.
- Token localStorage mein.
- Backend ke roles ya emails hardcode karna.
- `any` type (zaroori ho to comment ke saath reason, lekin ye comment bhi wahi rahe).
- Purane `iframe` approach ko copy karna.

---

## 13. Open decisions (confirm karne hain)

1. UI library: **Ant Design** ya **MUI**?
2. Refresh token: httpOnly cookie (recommended) ya koi aur approach?
3. Frontend aur Backend ka deployment: same domain (proxy) ya alag domain (CORS)?
