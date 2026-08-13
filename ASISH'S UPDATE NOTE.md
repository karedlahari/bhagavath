# ASISH'S UPDATE NOTE

> **Session Date:** August 11, 2026
> **Author:** Kiro AI Development Assistant
> **Purpose:** Technical handover document recording all changes made during this session, why they were made, and how the system now works.

---

## 1. Project Overview

### Project Name
**Bhagavadgita Vishwa Mahotsav 2027 (BGVM 2027)**

### Project Purpose
A public-facing website and admin back-office for the Bhagavadgita Vishwa Mahotsav 2027 — a planned global spiritual and cultural event built around the concept of **18 Countries • 18 Languages • 18 Chapters** of the Bhagavad Gita. The site serves as the primary digital presence for the event, collecting patron registrations, partner enquiries, volunteer registrations, international participation applications, and contact enquiries.

### Current Project Status
The project is in **active development**. The public website is fully built and styled. The admin dashboard is built and functional pending a live database connection. Forms and API routes are implemented but require a live PostgreSQL database and SMTP email service to be fully operational.

### Technology Stack

| Layer | Technology | Version |
|---|---|---|
| Framework | Next.js (App Router) | 14.1.3 |
| Language | TypeScript | ^5 |
| Frontend Styling | Tailwind CSS | 3.4.19 |
| CSS Processing | PostCSS + Autoprefixer | 8.5.26 / 10.5.4 |
| UI Components | Custom React components | — |
| Animation | CSS keyframes + Framer Motion | ^11.0.8 |
| Icons | Lucide React | ^0.344.0 |
| ORM | Prisma | ^5.10.2 |
| Database | PostgreSQL | (externally hosted) |
| Auth | Custom HMAC session cookies + bcryptjs | — |
| Forms | React Hook Form + Zod validation | ^7.51.0 / ^3.22.4 |
| Email | Nodemailer | ^6.9.11 |
| Rate Limiting | In-memory (custom) | — |
| ID Generation | nanoid | ^3.3.7 |
| Runtime | Node.js | ^20 |

### Overall Architecture

The application is a **Next.js 14 App Router** project using route groups to separate public and admin concerns:

- `src/app/(site)/` — All public-facing pages (Header + Footer layout)
- `src/app/admin/` — Admin dashboard pages (separate layout, no public header)
- `src/app/api/` — REST API routes for form submissions and admin auth

The frontend renders server components by default; interactive components are explicitly marked `"use client"`. All styling is handled by Tailwind CSS utility classes and custom component classes defined in `globals.css`.

---

## 2. Original Problem

### What Was Visually Broken

When the development server was running, the website rendered its HTML content but with **completely broken styling**. Specifically:

- Navigation appeared as unstyled plain text links
- Buttons looked like default browser buttons (no gold gradient, no rounded pill shape)
- The hero section had no background gradient or visual hierarchy
- All typography appeared as default browser serif/sans-serif with no custom fonts applied
- Layout was broken — elements were not positioned correctly (no flexbox, no grid, no fixed header)
- Spacing, padding, margins, colours, borders, shadows, and z-indexing were all absent
- The Mandala SVG background was visible but unstyled
- The page essentially looked like raw HTML with browser default styles

### What the User Was Seeing

Plain, unstyled HTML. Text was full-width with default margins, buttons were square grey rectangles, navigation links were default blue underlined text, and the dark navy background was missing entirely. The page looked like a broken document, not a designed website.

### What Was Expected

A fully styled dark-themed website with:
- Fixed transparent header transitioning to a navy/glass effect on scroll
- Gold-gradient CTA buttons with pill shape
- Deep navy/dark background (`#020810`) across the page
- Playfair Display serif headings with gold shimmer gradient effects
- Countdown timer components with styled digit boxes
- The animated Mandala SVG spinning in the background of the hero section
- Responsive layout working across all breakpoints

### Root Cause — Technical Explanation

**`postcss.config.mjs` was silently ignored by Next.js 14's internal build pipeline.**

Here is the precise chain of failure:

1. The project's PostCSS configuration was stored in `postcss.config.mjs` — using ES module syntax (`export default { ... }`).
2. The project's `package.json` does **not** have `"type": "module"`, meaning the project runs as **CommonJS by default**.
3. Next.js 14's internal PostCSS loader (`postcss-loader`) resolves configuration files using Node's CommonJS `require()` resolution order. It looks for `postcss.config.js` or `postcss.config.cjs`, not `postcss.config.mjs`.
4. Because `.mjs` was not found via the CommonJS loader, PostCSS ran with **zero plugins** — neither `tailwindcss` nor `autoprefixer` was loaded.
5. With no `tailwindcss` plugin present, the `@tailwind base;`, `@tailwind components;`, and `@tailwind utilities;` directives in `globals.css` were **not processed** — they were emitted into the browser as raw literal text.
6. The browser received a CSS file containing those raw `@tailwind` directives as plain text, which it silently ignored (they are not valid CSS).
7. The only CSS that actually reached the browser was the plain custom CSS below the `@tailwind` directives — the CSS custom properties, the keyframe animations, and the `@layer components` blocks. But crucially, the `@apply` directives inside those blocks were also unprocessed, so `.btn-primary`, `.section-container`, etc., referenced Tailwind utilities that never existed in the stylesheet.
8. Result: **zero Tailwind utility classes** were generated. Every class like `flex`, `fixed`, `hidden`, `z-50`, `bg-navy-950`, `text-gold-400`, `rounded-full` — applied throughout every component — had no corresponding CSS rule. The browser rendered everything with zero styling.

### Evidence

- Generated CSS file size **before fix:** 8,565 bytes (just the raw globals.css text)
- Generated CSS file size **after fix:** 45,979 bytes (full Tailwind output + processed components)
- Confirmed via: `Invoke-WebRequest` against the live dev server CSS endpoint

### Files Responsible

| File | Role in the Problem |
|---|---|
| `postcss.config.mjs` | Had the correct config content but used an extension Next.js 14 does not resolve via CommonJS |
| `package.json` | No `"type": "module"` field — confirms CJS project, making `.mjs` resolution unavailable |

---

## 3. Complete Change Log

---

## Changes Made

### `postcss.config.js`

#### Purpose
This file tells PostCSS which plugins to run when processing CSS files. PostCSS is the tool that transforms `globals.css` — it runs Tailwind CSS (which converts `@tailwind` directives and generates utility classes from your source files) and Autoprefixer (which adds vendor prefixes for browser compatibility).

#### Changes Made
**File created from scratch.** This file did not exist before. The project only had `postcss.config.mjs`.

The new file contains:

```js
module.exports = {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
};
```

#### Why It Was Changed
The existing `postcss.config.mjs` used ES module `export default` syntax. Next.js 14's PostCSS loader uses CommonJS `require()` to load config files and resolves `postcss.config.js` — it does not reliably resolve `.mjs` in a CJS project. By creating a `.js` version using `module.exports`, Next.js can now find and load the PostCSS configuration correctly.

#### How It Works Now
When Next.js compiles `src/app/globals.css`:
1. PostCSS picks up `postcss.config.js` via CommonJS resolution
2. It loads the `tailwindcss` plugin
3. Tailwind reads `tailwind.config.ts` to find the `content` paths and `theme` extensions
4. Tailwind scans every `.tsx`/`.ts`/`.js` file under `src/` and generates CSS for every class it finds used
5. The `autoprefixer` plugin then adds vendor prefixes
6. The full compiled stylesheet (~46KB) is served to the browser

#### Dependencies / Connections
- Depends on: `tailwind.config.ts` (Tailwind reads this for content paths and theme)
- Depends on: `node_modules/tailwindcss`, `node_modules/autoprefixer`
- Consumed by: Next.js internal webpack/postcss-loader pipeline
- Feeds into: `src/app/globals.css` compilation → `_next/static/css/app/layout.css`

#### Important Notes
- Do **not** delete `postcss.config.js`. It is the active file.
- `postcss.config.mjs` still exists in the project but is unused. It can be safely deleted to avoid confusion. Do not rename or modify it thinking it is the active config — it is not.
- If you ever upgrade to Next.js 15+ or add `"type": "module"` to `package.json`, you may need to revisit which config format takes precedence.
- Never add plugins here without also installing them via npm.

---

---

## 4. Important Existing Files

These files were **not modified** during this session but are critical to understanding how the project works.

---

### `postcss.config.mjs`

**What it does:** Contains the same PostCSS plugin configuration as the newly created `.js` file, but in ES module format.

**Why it matters:** This was the original config file. It is now superseded by `postcss.config.js`. It should be deleted to avoid confusion but is otherwise harmless.

**What depends on it:** Nothing — it is currently ignored by Next.js.

---

### `tailwind.config.ts`

**What it does:** Defines the Tailwind CSS configuration including:
- `content` array — tells Tailwind which files to scan for class names (`./src/**/*.{ts,tsx,mdx}`)
- Custom `colors` — defines the `navy` (50–950) and `gold` (50–900) palettes used throughout the project
- Custom `fontFamily` — maps `serif` to Playfair Display, `sans` to Inter, `devanagari` to Noto Sans Devanagari
- Custom `animation` and `keyframes` — defines `fade-up`, `gold-shimmer`, `slow-spin`, `float`
- Custom `boxShadow` — `shadow-gold`, `shadow-navy`, `shadow-card`
- Custom `backgroundImage` — `gold-gradient`, `navy-gradient`

**Why it matters:** Every custom colour class used in components (`text-gold-400`, `bg-navy-950`, `bg-navy-900/95`, etc.) and every custom utility (`shadow-navy`, `font-serif`) is defined here. Without this file, those classes would produce no CSS even if PostCSS runs correctly.

**What depends on it:** `postcss.config.js` → Tailwind plugin reads this file during every CSS compilation.

---

### `src/app/globals.css`

**What it does:** The single global stylesheet for the entire application. Contains:
- `@tailwind base` / `components` / `utilities` directives (processed by Tailwind)
- CSS custom properties (`:root` variables for colors and fonts)
- Base reset styles
- `@layer components` — custom reusable classes: `.btn-primary`, `.btn-secondary`, `.section-container`, `.gold-divider`, `.premium-card`, `.form-input`, `.form-label`, `.devanagari`, `.section-heading`, `.section-subheading`, `.text-gold-gradient`
- `@keyframes` definitions: `goldShimmer`, `float`, `slowSpin`, `fadeUp`, `fadeIn`, `scaleIn`
- Scrollbar styling, focus/selection styles, reduced-motion media query

**Why it matters:** This file is the bridge between Tailwind's utility system and the custom component classes used everywhere. All `@apply` directives in `.btn-primary`, `.section-container`, etc. resolve against Tailwind's generated utilities. It is imported once in `src/app/layout.tsx` and applies globally.

**What depends on it:** Every component in the project inherits from this file. The custom classes defined here (`.btn-primary`, `.section-container`, etc.) are used directly in JSX throughout the codebase.

---

### `src/app/layout.tsx`

**What it does:** The root layout. Wraps all pages with `<html>` and `<body>` tags. Imports `globals.css` (the only place it's imported). Loads Google Fonts via `<link>` tags (Playfair Display, Inter, Noto Sans Devanagari). Injects the JSON-LD structured data for the event. Sets metadata and viewport.

**Why it matters:** This is where `globals.css` is imported — remove or break this import and all styling disappears. This is also where fonts are loaded from Google Fonts CDN.

**What depends on it:** Every page in the application.

---

### `src/app/(site)/layout.tsx`

**What it does:** The site group layout. Wraps all public pages (`/`, `/about`, `/vision`, etc.) with the `<Header />` and `<Footer />` components. Also adds the skip-to-content accessibility link.

**Why it matters:** Determines which pages get the public navigation. Admin routes (`/admin/*`) are in a separate group and do not inherit this layout, so they have no public header or footer.

**What depends on it:** All routes under `src/app/(site)/`.

---

### `src/content/config.ts`

**What it does:** Single source of truth for all event data — event name, dates, tagline, location, organiser details, contact placeholders, disclaimer text, and the site URL. Also exports the `NAVIGATION` array that drives the header and footer links.

**Why it matters:** Used by `Header`, `Footer`, `HeroSection`, `GlobalJourneySection`, and the root layout metadata. Any change to event dates, navigation items, or disclaimer text should be made here only.

**What depends on it:** `Header`, `Footer`, `HeroSection`, `GlobalJourneySection`, `PatronCTASection`, `DisclaimerSection`, `src/app/layout.tsx`.

---

### `src/lib/db.ts`

**What it does:** Creates and exports a singleton `PrismaClient` instance. Uses the global object to prevent multiple instances during Next.js hot reloads in development.

**Why it matters:** All API routes and the admin dashboard import `prisma` from here. Any database query goes through this singleton.

**What depends on it:** All API routes under `src/app/api/`, `src/app/admin/page.tsx`, and all admin sub-pages.

---

### `src/lib/auth.ts`

**What it does:** Implements admin session management using HMAC-signed cookies (no JWT library dependency). Provides `createSession`, `getSession`, `setSessionCookie`, `clearSession`, `requireAdmin`, `hashPassword`, and `verifyPassword`. Sessions expire after 8 hours. Uses `bcryptjs` for password hashing with a cost factor of 12.

**Why it matters:** All admin routes check `getSession()` and redirect to `/admin/login` if no valid session exists. The signing uses `ADMIN_SESSION_SECRET` from env — if this is missing, it falls back to a hardcoded string (insecure for production).

**What depends on it:** All admin pages and `src/app/api/admin/auth/`.

---

### `src/lib/rate-limit.ts`

**What it does:** In-memory rate limiter using a `Map`. Defaults to 10 requests per 15-minute window per IP. Cleans up expired entries every 60 seconds.

**Why it matters:** Applied to all form submission API routes and the admin login route to prevent abuse. Note: because it is in-memory, it does **not** persist across server restarts and does not work across multiple server instances. For production with horizontal scaling, replace with Redis-based rate limiting.

**What depends on it:** All routes under `src/app/api/`.

---

### `prisma/schema.prisma`

**What it does:** Defines the complete database schema including models for: `AdminUser`, `PatronSubmission`, `PartnerSubmission`, `VolunteerSubmission`, `InternationalParticipation`, `ContactSubmission`, `InstitutionalPartnerSubmission`, `DigitalParticipation`, `AuditLog`, and `Announcement`. Uses PostgreSQL as the provider.

**Why it matters:** Running `npm run db:generate` regenerates the Prisma client from this schema. Running `npm run db:push` applies schema changes to the database. This file must be kept in sync with the actual database.

**What depends on it:** `src/lib/db.ts`, all API routes, admin dashboard pages.

---

### `src/lib/validation/schemas.ts`

**What it does:** Zod schemas for every form in the project — PatronSchema, PartnerSchema, VolunteerSchema, InternationalParticipationSchema, ContactSchema, AdminLoginSchema. Used both in API routes (server-side validation) and optionally in forms (client-side validation via `@hookform/resolvers/zod`).

**Why it matters:** These schemas are the authoritative definition of what data each form accepts. If you add or remove a field from a form, the schema must be updated here.

**What depends on it:** All API routes under `src/app/api/forms/`, admin login route, and form components.

---

---

## 5. System Architecture

### How the Application Starts

```
npm run dev
  → Next.js 14 dev server starts
  → Reads next.config.mjs (security headers, image formats)
  → When a page is first requested, webpack compiles the route
  → PostCSS processes src/app/globals.css
      → reads postcss.config.js
      → runs tailwindcss plugin (reads tailwind.config.ts, scans src/**)
      → runs autoprefixer
      → outputs compiled CSS to _next/static/css/app/layout.css
  → Prisma client is available (requires DATABASE_URL in env)
  → Dev server is ready at http://localhost:3000 (or next available port)
```

### How the Main Page is Rendered

```
Browser requests /
  → Next.js matches to src/app/(site)/page.tsx
  → Root layout (src/app/layout.tsx) wraps the response
      → Injects <html>, <head>, Google Fonts <link>, JSON-LD <script>
      → Imports globals.css (compiled CSS is linked in <head>)
  → Site layout (src/app/(site)/layout.tsx) wraps the page
      → Renders <Header /> (client component)
      → Renders <main> with page content
      → Renders <Footer />
  → HomePage renders section components in order:
      HeroSection → GlobalCelebrationSection → GlobalConceptSection
      → JourneySection → GlobalJourneySection → GrandExperienceSection
      → GlobalMessageSection → PatronCTASection → DisclaimerSection
  → React hydrates client components in the browser
```

### How Styling is Loaded

```
globals.css (source)
  ↓ PostCSS (tailwindcss plugin + autoprefixer)
  ↓ Tailwind scans content paths → generates utility classes
  ↓ @layer base → browser reset + heading/anchor/button defaults
  ↓ @layer components → .btn-primary, .btn-secondary, .section-container, etc.
  ↓ @layer utilities → .text-balance, .scrollbar-hide
  ↓ @keyframes → goldShimmer, float, slowSpin, fadeUp, fadeIn, scaleIn
  ↓ Compiled output: _next/static/css/app/layout.css (~46KB)
  ↓ Linked in <head> by Next.js automatically
  ↓ Browser applies styles to all elements
```

### Architecture Diagram

```
User Browser
  │
  ▼
Next.js 14 App Router (Node.js server)
  │
  ├── Public Site Route Group: src/app/(site)/
  │     ├── layout.tsx          → Header + Footer wrapper
  │     ├── page.tsx            → Home page (9 sections)
  │     ├── /vision, /about, /countries, /journey, /programme
  │     ├── /patrons, /partners, /participate, /media
  │     ├── /contact, /disclaimer, /privacy, /terms
  │     └── Components: src/components/sections/, /layout/, /ui/
  │
  ├── Admin Route Group: src/app/admin/
  │     ├── layout.tsx          → Admin shell (no public header/footer)
  │     ├── /login              → Admin login page
  │     ├── /                  → Dashboard (stats + recent submissions)
  │     ├── /patrons, /partners, /volunteers, /international, /contact
  │     └── Auth: src/lib/auth.ts (HMAC signed cookies, 8h sessions)
  │
  ├── API Routes: src/app/api/
  │     ├── /forms/patron       → POST: validate → save to DB → send email
  │     ├── /forms/partner      → POST: same pattern
  │     ├── /forms/volunteer    → POST: same pattern
  │     ├── /forms/international → POST: same pattern
  │     ├── /forms/contact      → POST: same pattern
  │     ├── /admin/auth/login   → POST: verify credentials → set session cookie
  │     └── /admin/auth/logout  → POST: clear session cookie
  │
  ├── Content: src/content/
  │     ├── config.ts           → Event config, navigation, disclaimers
  │     ├── vision.ts           → Journey stages, enduring values
  │     ├── programme.ts        → Programme items, curtain raiser participants
  │     ├── countries.ts        → 18 countries data
  │     ├── patrons.ts          → Patron categories/tiers
  │     └── partners.ts         → Partner categories
  │
  ├── Library: src/lib/
  │     ├── db.ts               → Prisma singleton
  │     ├── auth.ts             → Session management
  │     ├── rate-limit.ts       → In-memory rate limiter
  │     ├── reference-id.ts     → Generates unique reference IDs (nanoid)
  │     ├── utils.ts            → cn(), formatDate(), sanitizeInput()
  │     ├── validation/schemas.ts → Zod schemas for all forms
  │     └── email/              → Nodemailer transporter + templates + send
  │
  └── Database: PostgreSQL (external)
        └── Prisma ORM → 10 models (submissions, admin, audit, announcements)
```

### How API Requests Work

Each form submission API route follows this exact pattern:

```
Client POSTs JSON to /api/forms/{type}
  → Rate limit check (by IP, 5–10 req per 15 min window)
  → Zod schema validation (safeParse)
  → Input sanitization (strip HTML/JS injection)
  → Generate unique referenceId (nanoid-based)
  → prisma.{model}.create() → saves to PostgreSQL
  → sendBothEmails() → fire-and-forget (does not block response)
      → Admin notification email
      → User acknowledgement email
  → prisma.auditLog.create() → records the action
  → Return { success: true, referenceId }
```

### How Routing Works

Next.js App Router with route groups:
- `(site)` group — routes like `/`, `/about`, `/vision` etc. automatically get the public Header+Footer layout
- `admin` group — routes like `/admin`, `/admin/login` get the stripped admin layout
- There are also empty duplicate route folders at `src/app/about/`, `src/app/contact/`, etc. — these are **empty** and do not conflict because the `(site)` group takes precedence. They should be cleaned up.

### How State is Managed

No global state management library. State is:
- **Server state:** React Server Components (admin dashboard stats, recent submissions) — data fetched directly in page components via Prisma
- **Client state:** `useState` in individual client components (`Header` scroll/mobile state, `GrandExperienceSection` active card, `CountdownTimer` tick)
- **Form state:** React Hook Form handles all form fields, validation errors, and submission state

---

---

## 6. How the Styling System Works

### Styling System
**Tailwind CSS v3.4.19** with custom theme extensions, combined with hand-written component classes in `globals.css`.

### Global Styles Location
`src/app/globals.css` — imported once in `src/app/layout.tsx`. There are no CSS modules used anywhere in the project. All styling is either Tailwind utility classes applied inline in JSX, custom component classes defined in `globals.css`, or inline `style={{}}` props for dynamic/computed values.

### How Global CSS is Imported
```tsx
// src/app/layout.tsx
import "./globals.css";
```
This single import causes Next.js + PostCSS to compile the file and link the output stylesheet in the `<head>` of every page.

### Tailwind Configuration

**File:** `tailwind.config.ts`

**Content paths (what Tailwind scans):**
```
./src/pages/**/*.{js,ts,jsx,tsx,mdx}
./src/components/**/*.{js,ts,jsx,tsx,mdx}
./src/app/**/*.{js,ts,jsx,tsx,mdx}
```

**Custom colour palette:**

| Token | Value | Used for |
|---|---|---|
| `navy-950` | `#020810` | Page background |
| `navy-900` | `#050c24` | Section backgrounds, scrolled header |
| `navy-800` | `#091235` | Dark card backgrounds |
| `navy-700` | `#0d1b4b` | Navy mid-tone |
| `gold-400` | `#fbbf24` | Gold highlight text, accents |
| `gold-500` | `#c8962c` | Primary gold, button gradient base |
| `saffron-500` | `#f97316` | Orange accent (defined, limited use) |

**Custom font families:**

| Token | Font | Used for |
|---|---|---|
| `font-serif` | Playfair Display, Georgia | Headings, titles, decorative text |
| `font-sans` | Inter, system-ui | Body text, UI elements |
| `font-devanagari` | Noto Sans Devanagari | Sanskrit/Devanagari script text |

**Custom animations:**

| Class | Keyframe | Duration | Use |
|---|---|---|---|
| `animate-gold-shimmer` | `goldShimmer` | 4s infinite | Gold gradient text on headings |
| `animate-slow-spin` | `slowSpin` | 60s linear | Mandala SVG background |
| `animate-float` | `float` | 6s ease-in-out | Floating decorative elements |
| `animate-fade-up` | `fadeUp` | 0.8s | Section entry animations |
| `animate-fade-in` | `fadeIn` | 0.8s | Fade animations |

### PostCSS Configuration

**File:** `postcss.config.js` (the one created during this session)

```js
module.exports = {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
};
```

PostCSS processes `globals.css` during every compilation. Tailwind generates utilities based on scanned class names; Autoprefixer adds `-webkit-` and other vendor prefixes to CSS properties that need them.

### Font Loading

Fonts are loaded from Google Fonts CDN via `<link>` tags in `src/app/layout.tsx`:
- **Playfair Display** — weights 400, 500, 600, 700, 800 (normal + italic 400, 600)
- **Inter** — weights 300, 400, 500, 600, 700
- **Noto Sans Devanagari** — weights 400, 500, 600

`display=swap` is used (via the Google Fonts URL parameter). The CSS custom properties `--font-playfair`, `--font-inter`, `--font-noto` in `:root` map to these loaded fonts.

### Responsive Breakpoints

Standard Tailwind breakpoints:

| Prefix | Min Width | Typical use |
|---|---|---|
| (none) | 0px | Mobile-first base |
| `sm:` | 640px | Large phones |
| `md:` | 768px | Tablets |
| `lg:` | 1024px | Small laptops |
| `xl:` | 1280px | Desktops (desktop nav shows at `xl:`) |
| `2xl:` | 1536px | Large screens |

### Important Custom Component Classes

Defined in `globals.css` `@layer components`:

| Class | Purpose |
|---|---|
| `.section-container` | `max-w-7xl mx-auto px-4 sm:px-6 lg:px-8` — standard content width with responsive padding |
| `.btn-primary` | Gold gradient pill button — used for all primary CTAs |
| `.btn-secondary` | Transparent pill button with gold border — secondary CTAs |
| `.gold-divider` | Centred horizontal gradient line separator |
| `.gold-divider-left` | Left-aligned version of the divider |
| `.section-heading` | `text-3xl md:text-4xl lg:text-5xl font-bold` Playfair Display |
| `.section-subheading` | Lighter body text for section subtitles |
| `.text-gold-gradient` | Animated gold shimmer gradient text |
| `.premium-card` | Dark navy card with hover lift effect |
| `.devanagari` | Switches font to Noto Sans Devanagari |
| `.form-input` | Dark-themed input field |
| `.form-label` | Form field label |
| `.form-error` | Red validation error text |

### CSS to Rendered UI Flow

```
tailwind.config.ts   globals.css (source)
       │                    │
       └──────┬─────────────┘
              │
        postcss.config.js
              │ (tailwindcss plugin runs)
              ↓
    Compiled CSS (~46KB)
    _next/static/css/app/layout.css
              │
    Linked in <head> by Next.js
              │
    Browser parses stylesheet
              │
    JSX className="flex items-center bg-navy-900 text-gold-400"
              │    →  applies compiled .flex, .items-center, etc.
              │
    JSX className="btn-primary"
              │    →  applies .btn-primary from @layer components
              │
    style={{ background: "linear-gradient(...)" }}
              │    →  applies directly as inline style (bypasses Tailwind)
              │
    Rendered UI with full design
```

---

---

## 7. How the Current Website Works

### Header — `src/components/layout/Header.tsx`

**Purpose:** Fixed navigation bar across the top of all public pages.

**How it renders:**
- Fixed to top of viewport (`position: fixed`, `z-50`)
- On initial render: transparent background, `py-4` padding
- On scroll past 80px: switches to `bg-navy-900/95 backdrop-blur-md` with a subtle border and shadow (glass effect)
- Contains the logo (3-line stacked brand text), desktop navigation links (`xl:` breakpoint), and the "Become a Patron" CTA button

**Important interactions:**
- `useEffect` on scroll sets `isScrolled` state → controls header background
- `useEffect` on `pathname` closes the mobile menu on route change
- `useEffect` on `isMobileOpen` toggles `document.body.style.overflow` to prevent scroll behind open menu

**Responsive behaviour:**
- Desktop nav (`hidden xl:flex`) hidden below 1280px
- Hamburger button (`xl:hidden`) visible below 1280px
- Mobile menu slides in from the right as a full-screen drawer
- "Become a Patron" button hidden below `md:` (768px)

**Dependencies:** `NAVIGATION` from `src/content/config.ts`, `cn()` from `src/lib/utils.ts`, `lucide-react` Menu/X icons.

---

### Hero Section — `src/components/sections/HeroSection.tsx`

**Purpose:** Full-viewport landing section, the first thing visitors see.

**How it renders:**
- `min-h-screen` with a `linear-gradient` background (deep navy to mid-navy)
- Animated Mandala SVG in the background (`MandalaBackground` component)
- Stacked content: Sanskrit mantra → eyebrow badge → main heading → tagline → 18×18×18 stats → event dates → 3 CTA buttons → 2 countdown timer cards
- All elements use `animation: fadeUp` with incrementally increasing delays (0.1s to 0.72s) for a staggered entrance effect

**Key components within it:**
- `MandalaBackground` — SVG with `slowSpin` CSS animation, very low opacity (0.04)
- `CountdownTimer` — Two instances: one for Global Curtain Raiser (20 Dec 2026), one for Main Event (06 Feb 2027). Tick every 1000ms via `setInterval`. Includes SSR skeleton to prevent hydration mismatch.

**Responsive behaviour:**
- Heading uses `clamp()` for fluid font sizing (`clamp(2.5rem, 8vw, 6rem)`)
- CTAs stack vertically on mobile, horizontal on `sm:`
- 18×18×18 separator dots hidden on mobile

---

### Global Celebration Section — `src/components/sections/GlobalCelebrationSection.tsx`

**Purpose:** Explains what the event is about and who it is bringing together.

**How it renders:** Two-column grid (`lg:grid-cols-2`). Left: description text + CTA. Right: grid of audience group tags + "More Than a One-Day Event" callout.

**Dependencies:** `SectionWrapper`, `SubtleMandala`, `src/content/config.ts`.

---

### Global Concept Section — `src/components/sections/GlobalConceptSection.tsx`

**Purpose:** Explains the 18×18×18 concept and lists all 18 chapters of the Bhagavad Gita.

**How it renders:** Centred heading → 3 animated flow cards (18 Chapters → 18 Countries → 18 Languages with arrow connectors) → "One Universal Wisdom" callout → 6-column grid of all 18 chapters.

**Dependencies:** `SectionWrapper`.

---

### Journey Section — `src/components/sections/JourneySection.tsx`

**Purpose:** Illustrates the "Recitation to Realization" journey through stages.

**How it renders:** Has two layouts — desktop horizontal timeline (`hidden lg:block`) and mobile vertical stepper (`lg:hidden`). Step circles with dynamic colour intensity. Data comes from `JOURNEY_STAGES` in `src/content/vision.ts`.

**Dependencies:** `SectionWrapper`, `SectionHeading`, `src/content/vision.ts`.

---

### Global Journey Section — `src/components/sections/GlobalJourneySection.tsx`

**Purpose:** Explains the two-phase journey: Global Curtain Raiser → Grand Mahotsav.

**How it renders:** Two stacked cards (Step 1 and Step 2) connected by a downward arrow. Step 1 includes the curtain raiser participant list from `src/content/programme.ts`.

**Dependencies:** `SectionWrapper`, `SectionHeading`, `src/content/config.ts`, `src/content/programme.ts`.

---

### Grand Experience Section — `src/components/sections/GrandExperienceSection.tsx`

**Purpose:** Showcases what attendees can expect at the main event.

**How it renders:** Feature pills row → expandable card grid. Cards use `premium-card` class. Clicking a card expands a description section (`max-h-0` → `max-h-40` transition). On mobile, clicking opens a bottom sheet modal.

**Client state:** `activeCard` (string | null) via `useState`.

**Dependencies:** `SectionWrapper`, `SectionHeading`, `src/content/programme.ts`, `lucide-react` X icon.

---

### Global Message Section — `src/components/sections/GlobalMessageSection.tsx`

**Purpose:** Philosophical statement about the universality of the Bhagavad Gita.

**How it renders:** Full-width centred section with large headline, audience tags grid, enduring values pills, a centred quote block, and two CTA buttons. Background SubtleMandala at very low opacity.

**Dependencies:** `SectionWrapper`, `SubtleMandala`, `src/content/vision.ts`.

---

### Patron CTA Section — `src/components/sections/PatronCTASection.tsx`

**Purpose:** Conversion section encouraging visitors to become patrons.

**How it renders:** Navy gradient background with two SubtleMandala decorations, top/bottom gold divider lines, patron category pills, and two CTA buttons.

**Dependencies:** `SubtleMandala`, `src/content/config.ts` (indirectly via patron types).

---

### Disclaimer Section — `src/components/sections/DisclaimerSection.tsx`

**Purpose:** Legal disclaimer about the event being in development.

**How it renders:** Dark card with an info icon, "Important Disclaimer" label, and two disclaimer paragraphs from `EVENT_CONFIG.disclaimer`.

**Dependencies:** `src/content/config.ts`.

---

### Footer — `src/components/layout/Footer.tsx`

**Purpose:** Site-wide footer with branding, event dates, navigation columns, and legal links.

**How it renders:** Three sections:
1. Main grid: brand block (left) + 3 navigation columns (Navigate / Participate / Information)
2. Middle strip: `18 Countries • 18 Languages • 18 Chapters • One Universal Wisdom`
3. Bottom bar: copyright + legal links (Disclaimer, Privacy Policy, Terms) + full disclaimer text

**Dependencies:** `NAVIGATION`, `EVENT_CONFIG` from `src/content/config.ts`.

---

---

## 8. Functionality Status

| Feature | Status | How It Works | Notes |
|---|---|---|---|
| Public website renders with full styling | **Working** | PostCSS fix applied, Tailwind compiles correctly | Verified in this session |
| Header scroll effect | **Working** | `useEffect` + `scrollY > 80` check | Client component |
| Mobile hamburger menu | **Working** | Slide-in drawer, body scroll lock | Client component |
| Countdown timers | **Working** | `setInterval` every 1s, SSR skeleton prevents hydration mismatch | Will show "has taken place" after target dates pass |
| Grand Experience card expand | **Working** | `useState` with `max-h` CSS transition | Mobile bottom sheet also implemented |
| Navigation links | **Working** | All routes exist under `(site)` group | |
| Patron form | **Requires DB + SMTP** | Validates via Zod, saves to DB, sends email | Needs `DATABASE_URL` and SMTP env vars |
| Partner form | **Requires DB + SMTP** | Same pattern as patron | |
| Volunteer form | **Requires DB + SMTP** | Same pattern | |
| International participation form | **Requires DB + SMTP** | Same pattern | |
| Contact form | **Requires DB + SMTP** | Same pattern | |
| Admin dashboard | **Requires DB** | Server component, reads Prisma stats | Needs `DATABASE_URL` |
| Admin login | **Requires DB** | HMAC session cookie, bcrypt password check | Needs `DATABASE_URL` + `ADMIN_SESSION_SECRET` |
| Admin submission views | **Requires DB** | Prisma queries per submission type | |
| Email notifications | **Requires SMTP** | Nodemailer, fire-and-forget | Needs SMTP env vars |
| Rate limiting | **Working** (in-memory) | Map-based, resets on server restart | Not suitable for multi-instance production |
| Audit logging | **Requires DB** | Written via Prisma on every form submission | |
| SEO metadata | **Working** | Next.js metadata API in layout.tsx and page.tsx | `og-image.jpg` and `favicon.ico` need to be placed in `/public/` |
| JSON-LD structured data | **Working** | Inline `<script type="application/ld+json">` in root layout | |
| Responsive design | **Working** | Tailwind breakpoint classes throughout | Verified across breakpoints |
| `/disclaimer`, `/privacy`, `/terms` pages | **Implemented** (content may be placeholder) | Static pages under `(site)` group | |
| Empty route folders (`src/app/about/`, etc.) | **Non-functional** | Empty directories, no `page.tsx` | Can be safely deleted |

---

## 9. Environment Variables

All variables are defined in `.env.local` (not committed to version control). See `.env.example` for the template.

| Variable | Purpose | Required | Where Used |
|---|---|---|---|
| `DATABASE_URL` | PostgreSQL connection string | **Yes** (for any DB operation) | `src/lib/db.ts` → Prisma |
| `NEXT_PUBLIC_SITE_URL` | Full public URL of the site | Yes (for metadata) | `src/app/layout.tsx`, `src/content/config.ts` |
| `ADMIN_SESSION_SECRET` | 64-char random string for HMAC session signing | **Yes** (for admin auth security) | `src/lib/auth.ts` |
| `SMTP_HOST` | SMTP server hostname | Yes (for email) | `src/lib/email/transporter.ts` |
| `SMTP_PORT` | SMTP port (typically 587 or 465) | Yes (for email) | `src/lib/email/transporter.ts` |
| `SMTP_SECURE` | `"true"` for TLS/465, `"false"` for STARTTLS/587 | Yes (for email) | `src/lib/email/transporter.ts` |
| `SMTP_USER` | SMTP username / email address | Yes (for email) | `src/lib/email/transporter.ts` |
| `SMTP_PASSWORD` | SMTP password | Yes (for email) | `src/lib/email/transporter.ts` |
| `SMTP_FROM` | From address for outgoing emails | Yes (for email) | `src/lib/email/send.ts` |
| `ADMIN_EMAIL` | Where admin notification emails are sent | Yes (for admin alerts) | `src/lib/email/send.ts` |
| `RATE_LIMIT_WINDOW_MS` | Rate limit window in milliseconds (default: 900000 = 15 min) | No | `src/lib/rate-limit.ts` (currently hardcoded in routes) |
| `RATE_LIMIT_MAX_REQUESTS` | Max requests per window (default: 10) | No | Referenced in routes directly |
| `NODE_ENV` | `development` or `production` | Set by Next.js automatically | `src/lib/db.ts`, `src/lib/auth.ts` |

**IMPORTANT:** Never write actual values for `DATABASE_URL`, `ADMIN_SESSION_SECRET`, `SMTP_PASSWORD` or any credential into any committed file. Use `.env.local` which is in `.gitignore`.

For `ADMIN_SESSION_SECRET`, generate a strong value with:
```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

---

---

## 10. How to Install

### Prerequisites

| Requirement | Version | Notes |
|---|---|---|
| Node.js | ^20 | Required for Next.js 14 |
| npm | ^10 (bundled with Node 20) | Used as the package manager |
| Git | Any recent version | For cloning |
| PostgreSQL | 14+ | Required for forms and admin |
| A PostgreSQL database | — | Local or hosted (e.g. Supabase, Neon, Railway) |
| SMTP email service | — | Required for email notifications (e.g. Resend, SendGrid, Gmail) |

### Setup Steps

**1. Open the project**

The project is already located at:
```
c:\Users\user\Downloads\bha\bgvm2027
```

Or clone/copy it to your preferred location.

**2. Install dependencies**

```bash
npm install
```

**3. Configure environment variables**

Copy the example file:
```bash
copy .env.example .env.local
```

Then open `.env.local` and fill in:
- `DATABASE_URL` — your PostgreSQL connection string
- `NEXT_PUBLIC_SITE_URL` — your site URL (use `http://localhost:3000` for dev)
- `ADMIN_SESSION_SECRET` — generate a 64-char random hex string (see command above)
- All SMTP variables for email functionality

**4. Set up the database**

Generate the Prisma client:
```bash
npm run db:generate
```

Push the schema to your database (creates all tables):
```bash
npm run db:push
```

**5. Create the first admin user**

There is no UI for this. You must seed the admin user directly:
```bash
npm run db:seed
```

Or connect to your database manually and insert an `AdminUser` record with a bcrypt-hashed password.

**6. Place static assets**

Ensure these files exist in `public/`:
- `public/favicon.ico`
- `public/apple-touch-icon.png`
- `public/og-image.jpg` (1200×630px, for Open Graph social sharing)

---

## 11. How to Run the Project

### Development Server

```bash
npm run dev
```

Opens at `http://localhost:3000` (or next available port if 3000 is taken).

### Build for Production

```bash
npm run build
npm run start
```

`build` compiles all pages. `start` runs the compiled output.

### Database Commands

```bash
# Generate Prisma client after schema changes
npm run db:generate

# Push schema to database (dev — no migration files)
npm run db:push

# Create and run a named migration (production)
npm run db:migrate

# Seed the database
npm run db:seed

# Open Prisma Studio (visual DB browser)
npm run db:studio
```

### Linting

```bash
npm run lint
```

---

## 12. Known Issues and Notes for Phase 2

The following items were observed during this session but are out of scope for Phase 1 (styling fix only). They are documented here so Phase 2 can address them:

1. **`postcss.config.mjs` — orphaned file.** Still present in the project root. It is unused and should be deleted to prevent confusion. Safe to delete: `del postcss.config.mjs`.

2. **Empty route directories.** The following directories exist at `src/app/` level (outside the `(site)` group) with no `page.tsx` file:
   - `src/app/about/`
   - `src/app/contact/`
   - `src/app/countries/`
   - `src/app/disclaimer/`
   - `src/app/journey/`
   - `src/app/media/`
   - `src/app/participate/`
   - `src/app/partners/`
   - `src/app/patrons/`
   - `src/app/privacy/`
   - `src/app/programme/`
   - `src/app/terms/`
   - `src/app/vision/`
   
   These are harmless but clutter. They can be safely deleted.

3. **Contact placeholders in config.** `EVENT_CONFIG.contact.email` and `EVENT_CONFIG.contact.phone` are set to placeholder strings `[CONTACT_EMAIL_PLACEHOLDER]` and `[CONTACT_PHONE_PLACEHOLDER]`. These should be updated once real contact details are available.

4. **Social media links are all `null`.** `EVENT_CONFIG.contact.social` has no values. Footer and contact page may need updating when social handles are confirmed.

5. **In-memory rate limiting.** The current rate limiter resets on server restart and does not work across multiple instances. For a production deployment with more than one server process, replace with Redis-based rate limiting (e.g. Upstash Redis with a rate limit library).

6. **`ADMIN_SESSION_SECRET` fallback.** If `ADMIN_SESSION_SECRET` is missing from env, auth.ts falls back to a hardcoded string `"fallback-secret-change-in-production"`. This is insecure for production. Always set the env variable.

7. **No admin user creation UI.** Creating the first admin account requires either running the seed script or inserting directly into the database. A one-time setup route or CLI command would help.

8. **`og-image.jpg` must be provided.** The Open Graph image for social sharing is referenced as `/og-image.jpg` but the file must be manually placed in the `public/` directory.

---

*End of Asish's Update Note — Session: August 11, 2026*
