# ProjecEvolve — Rebuilt

Modern rebuild of [projecevolve.com](https://projecevolve.com) using:

- **Frontend:** [Remix v2](https://remix.run) (React) + [Vite](https://vitejs.dev)
- **Styling:** [Tailwind CSS v3](https://tailwindcss.com)
- **CMS:** [Strapi v5](https://strapi.io) (self-hosted)
- **Deployment:** [Vercel](https://vercel.com)

---

## Project Structure

```
projecevolve-new/
├── app/                    # Remix frontend
│   ├── components/         # Shared UI components
│   │   ├── Header.tsx
│   │   ├── Footer.tsx
│   │   ├── PageLayout.tsx
│   │   ├── ServiceCard.tsx
│   │   ├── ServicePage.tsx
│   │   └── TestimonialCard.tsx
│   ├── lib/
│   │   └── strapi.ts       # Strapi API client + static fallbacks
│   ├── routes/
│   │   ├── _index.tsx                    # Homepage
│   │   ├── about-us.tsx
│   │   ├── contact.tsx
│   │   ├── outsourcing.tsx
│   │   ├── business-development.tsx
│   │   ├── project-management.tsx
│   │   └── supply-chain-management.tsx
│   ├── root.tsx
│   └── tailwind.css
├── strapi-cms/             # Strapi headless CMS
│   ├── config/
│   ├── src/api/
│   │   ├── service/
│   │   ├── team-member/
│   │   ├── testimonial/
│   │   └── site-setting/
│   └── .env.example
├── vercel.json
└── .env.example
```

---

## Getting Started

### 1. Install dependencies

```bash
# Frontend
npm install

# CMS
cd strapi-cms && npm install
```

### 2. Environment Variables

**Frontend** — copy `.env.example` to `.env`:
```bash
cp .env.example .env
```

Set your Strapi URL and API token (generate one in Strapi Admin → Settings → API Tokens):
```
STRAPI_URL=http://localhost:1337
STRAPI_TOKEN=your-api-token
```

**CMS** — copy `strapi-cms/.env.example` to `strapi-cms/.env` and fill in the secrets:
```bash
cd strapi-cms && cp .env.example .env
```

Generate secret values with:
```bash
node -e "console.log(require('crypto').randomBytes(32).toString('base64'))"
```

### 3. Start Strapi CMS

```bash
cd strapi-cms
npm run develop
```

Strapi admin will be available at `http://localhost:1337/admin`.

**First-time setup in Strapi Admin:**
1. Create your admin account
2. Go to **Settings → API Tokens** → create a read-only token → copy it to your `.env`
3. Go to **Settings → Roles → Public** and enable `find`/`findOne` on all content types
4. Add your content: Services, Team Members, Testimonials, Site Settings

### 4. Start the Remix frontend

```bash
# In the root directory
npm run dev
```

Site will be available at `http://localhost:5173`.

> **Note:** The site includes fully functional static fallbacks for all content, so it works even without Strapi running.

---

## Pages

| Route | Page |
|-------|------|
| `/` | Homepage with hero, services, why us, testimonials |
| `/about-us` | Team, mission, values |
| `/contact` | Contact form with server-side validation |
| `/outsourcing` | Outsourcing service page |
| `/business-development` | Business development service page |
| `/project-management` | Project management service page |
| `/supply-chain-management` | Supply chain service page |

---

## Deployment

### Frontend (Vercel)

1. Push to GitHub
2. Import repo in [vercel.com](https://vercel.com)
3. Add environment variables: `STRAPI_URL`, `STRAPI_TOKEN`
4. Deploy — Vercel auto-detects Remix

### CMS (Strapi)

Deploy Strapi to any Node.js host (Railway, Render, Fly.io, DigitalOcean, etc.):

1. Switch `DATABASE_CLIENT` to `postgres` in production
2. Set all env vars on the host
3. Run `npm run build` then `npm run start`

---

## Content Management

All content is editable through the Strapi admin panel at `/admin`:

- **Services** — edit titles, descriptions, icons, process steps, highlights
- **Team Members** — add/edit team profiles and photos
- **Testimonials** — manage client quotes and ratings
- **Site Settings** — global contact info, company name, branding

The Remix app gracefully falls back to static hardcoded data if Strapi is unreachable.
