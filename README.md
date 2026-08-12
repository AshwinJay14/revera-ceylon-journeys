# Revera Ceylon Journeys

A production-ready Next.js migration of the official [Revera Ceylon Journeys](https://reveraceylon.com/) website. The project presents premium Sri Lankan travel experiences across five statically generated, multilingual pages.

![Revera Ceylon Journeys](public/images/sigiriya_hero.png)

## Highlights

- Migrated from static HTML, CSS and JavaScript to Next.js App Router and TypeScript
- Five SEO-ready routes with canonical metadata, sitemap and robots configuration
- English, Japanese and German content switching with persistent language preference
- Responsive navigation, reveal animations, travel enquiry flow and WhatsApp contact
- Static export for fast, low-cost deployment to any static host
- Automated lint and production-build checks with GitHub Actions

## Technology

- Next.js 16
- React 19
- TypeScript 5
- CSS
- GitHub Actions

## Project structure

```text
src/
├── app/          # Routes, metadata, sitemap and global styles
├── components/   # Shared navigation, footer and client enhancements
├── content/      # Trusted page content migrated from the original site
├── data/         # Typed multilingual copy
└── lib/          # Page registry and server-side content loading
public/
├── images/       # Destination and tour photography
└── media/        # Hero video
scripts/          # Repeatable legacy-content migration utility
```

The original authored page fragments are stored under `src/content` and rendered only from source-controlled files. User input is never inserted into this HTML. Shared site chrome and behavior have been moved into reusable React components.

## Local development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Quality checks

```bash
npm run lint
npm run build
```

The production build is exported to `out/`.

## Contact-form behavior

Submitting the enquiry form opens a pre-addressed email draft in the visitor's email application. A production form endpoint can be connected later without changing the visual design.

## Ownership

This repository contains proprietary client branding, content and media. It is published as a professional portfolio project; no permission to reuse those materials is granted by the presence of this repository.
