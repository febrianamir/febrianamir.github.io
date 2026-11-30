# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Two audiences visit febrianamir.com, and both must leave knowing whether to contact Febrian:

1. **Hiring side**: recruiters, engineering managers and tech leads screening a software engineer. They skim fast, want proof of real production work, the stack, years of experience, and a CV they can download.
2. **Client side**: founders, small businesses and teams who need software built. They want to know what Febrian can build for them, see shipped products, and reach him quickly.

No specific job role is stated publicly (user decision). Available cities are Jakarta and Makassar, Indonesia (user decision, 2026-11-30); show them beside the open-to-work signal.

## Product Purpose

A personal site that does two jobs:

1. Get Febrian hired as a software engineer (traditional job seeking).
2. Win freelance projects as a software/product creator, in two offers only: **building web apps / MVPs end to end**, and **backend & API work**.

Success: a recruiter downloads the CV or emails; a prospective client messages on email or WhatsApp.

## Positioning

A software engineer (strongest on the backend) who ships complete products. Present him as "Software Engineer", not "Backend Engineer" (user decision, 2026-11-30); past job titles stay as they were. Three years building production backends for auction, automotive-commerce, B2B marketplace and inspection platforms (MSL Lelang, Caready, Tomazz, Birdmobil), plus BikininCV, a product he built alone and shipped end to end.

## Operating Context

- Static Hugo site on GitHub Pages, custom domain febrianamir.com (`static/CNAME`).
- Hugo theme in `themes/febrianamir`; plain CSS, small vanilla JS; no CSS framework. Add dependencies only when truly necessary (user constraint).
- Sections: home (about), `/projects/`, `/posts/` (blog, one post today), and the BikininCV tool at `/tools/bikinincv/` (a prebuilt static app, not part of the theme).
- The site is bilingual: English at `/` (default) and Bahasa Indonesia at `/id/`, switched from a header dropdown. Interface copy lives in `i18n/en.yaml` and `i18n/id.yaml`; translatable data fields in `data/` are keyed by language. Blog posts are English-only by user decision (2026-11-30) and are not translated; the Indonesian menu links to them. BikininCV's own UI is Indonesian.

## Capabilities and Constraints

- Content lives in Markdown under `content/`; layouts in the theme.
- CV PDF at `static/documents/cv-febrian-amir.pdf`; source data in `cv-content.json` (BikininCV backup export).
- Must keep: blog posts and their image zoom, the BikininCV tool path, the CV download.

## Evidence on Hand

- **Experience** (from `cv-content.json`):
  - Backend Engineer, PT Kode Inovasi Teknologi (CODR), 09/2022 – 10/2025: distributed and microservice architectures across automotive commerce, B2B marketplaces, auction and inspection; Odoo ERP integration; Xendit payments (Virtual Account, QR); Kafka/Redis workers; schedulers; Laravel → Go API migration; Agile with PM/EM/QA/DevOps; observability with Elasticsearch, Sentry, SigNoz.
  - Full Stack Developer, PT. Batara Guru Teknologi, 09/2021 – 08/2022: React/Next.js frontends, Go + Redis + MongoDB + MinIO APIs, testing, VPS deployment.
  - Fullstack JavaScript Bootcamp, Dumbways, 06/2021 – 08/2021.
- **Skills**: Go, JavaScript, PHP; PostgreSQL, MySQL, MongoDB, Redis, SQLite; React, Next.js, Svelte; Node.js, Express, Laravel, Gin, GORM; Swagger, API Blueprint; Kafka, Google Pub/Sub; Docker, Git; AI-assisted development with Claude Code.
- **Languages**: Indonesian (native), English (intermediate).
- **Projects**: MSL Lelang, Caready, Tomazz, Birdmobil (work projects, live URLs and screenshots in `static/images/projects/`); BikininCV (own product: free CV builder in the browser, pick a template, fill in data, download PDF, no sign-up, data stays on the device; 5 templates; previews in `static/tools/bikinincv/templates/`).
- **Contact**: febrianamir.work@gmail.com, WhatsApp +62 882-0223-38723, GitHub github.com/febrianamir, LinkedIn linkedin.com/in/febrianamir. All may be public.
- **Portrait**: `static/images/avatar.jpg`.
- **Absent, never fabricate**: testimonials, client logos beyond the listed projects, metrics or performance numbers, pricing, user counts for BikininCV.

## Product Principles

1. Proof before claims: every capability points to shipped work.
2. Serve both readers without making either wade through the other's pitch.
3. One obvious next step for each audience: CV for hiring, message for clients.
4. Honest scope: offer only web apps/MVPs and backend/API work.

## Accessibility & Inclusion

No product-specific standard established; meet WCAG 2.2 AA as the baseline.
