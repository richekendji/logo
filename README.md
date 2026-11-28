# Logobeas

Premium, dark, minimalist website for **Logobeas** — a logo design and brand identity studio.

- Intended domain: **logobeas.it**
- Stack: **Next.js 16 (App Router)**, **React 19**, **TypeScript**, **Tailwind CSS v4**
- No database, no authentication, no Supabase, no custom backend
- Static-friendly and ready to deploy on Vercel (or any Node.js host)

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Production checks:

```bash
npm run lint
npm run build
npm start
```

## Pages

| Route              | Content                                                     |
| ------------------ | ----------------------------------------------------------- |
| `/`                | Hero, packages, about, process, FAQ, final call to action   |
| `/contact`         | Contact details and project brief guidance                  |
| `/privacy-policy`  | Editable privacy policy template                            |
| `/terms-of-service`| Editable terms of service template                          |
| `/refund-policy`   | Editable refund policy template                             |

Also included: custom 404 page, `sitemap.xml`, `robots.txt`, favicon, and a generated Open Graph image.

## Before launch — replace the placeholders

All editable business content lives in:

- `src/lib/site.ts` — contact details, legal placeholders, packages, payment links, FAQ copy
- `src/app/privacy-policy/page.tsx`
- `src/app/terms-of-service/page.tsx`
- `src/app/refund-policy/page.tsx`
- `src/app/contact/page.tsx` (uses `site.ts`)

### Payment links

In `src/lib/site.ts`, replace each `paymentLink` value:

| Package                    | Placeholder                    |
| -------------------------- | ------------------------------ |
| Basic Logo Design — $50    | `[INSERT $50 PAYMENT LINK]`    |
| Standard Logo Design — $100| `[INSERT $100 PAYMENT LINK]`   |
| Premium Logo Design — $250 | `[INSERT $250 PAYMENT LINK]`   |
| Business Branding — $500   | `[INSERT $500 PAYMENT LINK]`   |

When a value starts with `http://` or `https://`, the corresponding **Get Started**
button links directly to that checkout URL (opening in a new tab). Until then it
routes to `/contact`, so no fake payment flow exists.

### Business details and policies

Search the project for `[INSERT` to find every editable placeholder, including:

- Contact email, response time, business hours, social links
- Registered business name, address, registration/VAT number
- Governing law / jurisdiction and effective date
- Delivery times, refund terms, revision and file-format details
- Cookie/analytics, hosting, email, file-storage, and payment-provider details

Review the legal pages with a qualified professional and adapt them to the
studio's actual policies and local law before publishing.

## Deployment

1. Push the repository to GitHub.
2. Import it into Vercel (framework preset: Next.js). No environment variables are required.
3. Add `logobeas.it` as the custom domain.
4. Add the real payment links and business details, then redeploy.

## Project structure

```text
src/
  app/                 App Router pages, metadata, sitemap, robots, OG image
  components/          Shared UI (header, footer, logo, legal layout, icons)
  components/home/     Home page sections
  lib/site.ts          Site configuration, packages, FAQ, placeholders
```
