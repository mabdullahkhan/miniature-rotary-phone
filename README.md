# NextGen Research Lab — Website

A production-oriented Next.js App Router implementation based on the supplied master website development specification.

## Stack
- Next.js 16
- React 19
- TypeScript
- Tailwind CSS 4
- Framer Motion
- Lucide React

## Run

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Content model

Editable content lives primarily in `data/content.ts`. Replace every `[EXAMPLE ...]`, `[ADD ...]`, and `[UPLOAD ...]` token with verified information before publishing.

## Production checklist

1. Set `metadataBase` / site domain when the real domain is known.
2. Connect the contact form to the chosen backend/email endpoint.
3. Replace placeholder visuals and content.
4. Add real publications, projects, team, partners, achievements, products and impact metrics.
5. Generate and validate real sitemap/robots URLs.
6. Add analytics and privacy/consent tooling if required.
7. Run accessibility, performance and security audits before deployment.
