# Revera Ceylon Journeys

A production-ready website built for [Revera Ceylon Journeys](https://reveraceylon.com/), a premium Sri Lankan travel company. The platform presents curated travel experiences across five fast, statically generated multilingual pages.

![Revera Ceylon Journeys](public/images/sigiriya_hero.png)

## Highlights

- Built with Next.js App Router, React and TypeScript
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
├── content/      # Source-controlled page content
├── data/         # Typed multilingual copy
└── lib/          # Page registry and server-side content loading
public/
├── images/       # Destination and tour photography
└── media/        # Hero video
scripts/          # Content preparation utilities
```

Page content is stored under `src/content` and rendered only from source-controlled files. User input is never inserted into this HTML. Shared navigation, footer and interactive behavior are implemented as reusable React components.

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
