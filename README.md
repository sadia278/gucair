# Global University Consortium of AI Readiness (GUCAIR)

A full-stack website for a university consortium focused on AI readiness, AI education, research collaboration and responsible AI adoption.

**Live website:** (add your Vercel link here)

## Pages

| Page | Address | What it does |
|---|---|---|
| Home | `/` | Introduction, readiness pillars, programs, research, events, newsletter |
| About Us | `/about` | Mission, vision, values and objectives |
| AI Readiness Framework | `/framework` | Six pillars, four levels and an interactive readiness self-check |
| Programs | `/programs` | Program details and common questions |
| University Directory | `/universities` | Search and country filter. A listing does not mean membership or partnership |
| Research | `/research` | Published frameworks and reports |
| Events | `/events` | Upcoming international AI conferences |
| News | `/news` | News about AI in higher education, linked to sources |
| Contact | `/contact` | Validated contact form |
| Privacy | `/privacy` | What information the site stores |
| Admin | `/admin` | Password-protected management panel |

## Features

- Responsive design for desktop and mobile
- Interactive AI readiness self-check
- University search and filtering
- Newsletter subscription and contact form saved to the database
- Admin panel: view and delete messages and subscribers; add, edit and delete universities, research, events and news
- Admin security: signed HTTP-only cookie and a limit on failed sign-in attempts
- SEO: page titles, descriptions, sitemap and robots file
- Accessibility: keyboard focus styles, form labels, skip link and reduced-motion support
- Custom 404 page and favicon

## Technology

| Part | Tools |
|---|---|
| Frontend | Next.js, React, TypeScript, Tailwind CSS |
| Backend | Next.js API routes |
| Database | MongoDB Atlas, Mongoose |
| Hosting | Vercel |

## Database collections

| Collection | Content |
|---|---|
| `universities` | Name, city, country, AI unit, description, website |
| `resources` | Title, publisher, category, link |
| `events` | Title, dates, place, website |
| `news` | Headline, date, source, summary, link |
| `subscribers` | Newsletter email addresses |
| `messages` | Contact form messages |
| `login_attempts` | Failed administrator sign-ins |

## Project structure

- `app/` pages and API routes
- `components/` reusable interface parts
- `lib/` shared logic and settings
- `models/` database models
- `data/seed.json` starting data
- `scripts/seed.mjs` copies the starting data into the database

## Run locally

1. `npm install`
2. Copy `.env.example` to `.env.local` and fill in `MONGODB_URI`, `ADMIN_PASSWORD` (at least 8 characters) and `AUTH_SECRET` (at least 32 characters).
3. `npm run seed` (first time only; running it again overwrites matching records)
4. `npm run dev`, then open http://localhost:3000
