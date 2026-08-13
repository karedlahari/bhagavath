# Bhagavadgita Vishwa Mahotsav 2027

**One Journey - Recitation to Realization**  
18 Countries • 18 Languages • 18 Chapters

---

## Overview

Production-ready Next.js 14 website for Bhagavadgita Vishwa Mahotsav 2027 — a landmark global spiritual and cultural initiative.

- **Global Curtain Raiser:** 20 December 2026
- **Main Global Event:** 06 February 2027, Hyderabad, Telangana, India
- **Event Ideation & Execution:** Propel Forge

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 14 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS |
| Animation | Framer Motion |
| Forms | React Hook Form + Zod |
| Database | PostgreSQL + Prisma ORM |
| Email | Nodemailer (SMTP) |
| Auth | Custom HMAC session cookies |
| Security | Rate limiting, input sanitization, security headers |

---

## Installation

### Prerequisites
- Node.js 18+
- PostgreSQL database
- SMTP email account

### Steps

```bash
# 1. Install dependencies
cd bgvm2027
npm install

# 2. Copy and fill environment variables
cp .env.example .env.local
# Edit .env.local with your values

# 3. Generate Prisma client
npm run db:generate

# 4. Run database migrations
npm run db:migrate

# 5. Seed admin user
npm run db:seed

# 6. Start development server
npm run dev
```

Open http://localhost:3000

---

## Environment Variables

Copy `.env.example` to `.env.local`:

```env
DATABASE_URL="postgresql://user:pass@localhost:5432/bgvm2027"
ADMIN_SESSION_SECRET="64-char-random-string"
SMTP_HOST="smtp.example.com"
SMTP_PORT="587"
SMTP_SECURE="false"
SMTP_USER="user@example.com"
SMTP_PASSWORD="your-password"
SMTP_FROM="BGVM 2027 <noreply@bgvm2027.com>"
ADMIN_EMAIL="admin@bgvm2027.com"
NEXT_PUBLIC_SITE_URL="https://www.bgvm2027.com"
```

---

## Database Setup

```bash
# Push schema to database
npm run db:push

# Or run migrations (recommended for production)
npm run db:migrate

# Seed admin user (email: admin@bgvm2027.com, password: Admin@BGM2027!)
npm run db:seed

# View database in browser
npm run db:studio
```

> **IMPORTANT:** Change the admin password immediately after first login.

---

## Admin Dashboard

Access at `/admin/login`

- **Default email:** admin@bgvm2027.com
- **Default password:** Admin@BGM2027!

Sections:
- `/admin` — Overview dashboard
- `/admin/patrons` — Patron requests
- `/admin/partners` — Partner enquiries
- `/admin/volunteers` — Volunteer registrations
- `/admin/international` — International participation
- `/admin/contact` — Contact enquiries

---

## Production Build

```bash
npm run build
npm run start
```

---

## Deployment

### Vercel (Recommended)
1. Push to GitHub
2. Import to Vercel
3. Add environment variables in Vercel dashboard
4. Deploy

### VPS / cPanel
```bash
npm run build
# Use PM2 or similar process manager
pm2 start npm --name "bgvm2027" -- start
```

### Database (PostgreSQL)
- **Neon** (serverless PostgreSQL) — recommended for Vercel
- **Supabase** — free tier available
- **Railway** — simple setup
- **Self-hosted** — standard PostgreSQL

---

## Important Notes

- All 18 countries listed are **proposed**, not confirmed
- No dignitaries are confirmed unless officially announced
- The final venue will be officially announced following confirmation
- All form submissions are expressions of interest only

---

## Support

For technical issues, contact the development team via the admin dashboard or raise a GitHub issue.
