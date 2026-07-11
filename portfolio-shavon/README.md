# Portfolio Builder

A modern, responsive landing page for a portfolio-design service targeted at freelancers. Built with **React 18 + TypeScript + Vite**.

## Stack

- React 18 + TypeScript
- Vite 5 (zero-config dev/build)
- Plain CSS (custom properties for theming, no framework needed)
- Google Fonts (Poppins)

## Project structure

```
portfolio-shavon/
├── index.html              # Vite entry HTML
├── package.json
├── tsconfig.json
├── tsconfig.node.json
├── vite.config.ts
└── src/
    ├── main.tsx            # React root mount
    ├── App.tsx             # All page sections
    ├── index.css           # Theme + responsive styles
    └── vite-env.d.ts
```

## Develop

```bash
npm install
npm run dev
```

Opens on http://localhost:5173 with hot reload.

## Build (production)

```bash
npm run build
```

Outputs static assets to `dist/`. Ready to drop on Vercel, Netlify, GitHub Pages, or any static host.

## Deploy to Vercel

1. Push this repo to GitHub.
2. Import the repo at [vercel.com/new](https://vercel.com/new).
3. Vercel auto-detects Vite — no config needed.
   - Build command: `npm run build`
   - Output directory: `dist`
4. Hit **Deploy**. Done.

Or from the CLI:

```bash
npm i -g vercel
vercel        # first time — link to your Vercel account
vercel --prod # production deploy
```

## Sections

- Fixed nav (logo, anchor links, "Create Now" CTA)
- Hero (h1 + dual CTAs, animated floating shapes)
- Services grid (6 cards: Custom Design, Responsive, Fast, Easy Update, SEO, Premium)
- Portfolio grid (2 sample freelancer portfolios)
- CTA banner
- Contact (info + start-your-journey card)
- Footer + floating "Create Now" badge

All "Create Now" / "Submit" CTAs link to the same Google Form.

## Editing content

- **Services & portfolio data** — arrays at the top of `src/App.tsx` (`SERVICES`, `PORTFOLIO_ITEMS`).
- **Form / portfolio URLs** — `GOOGLE_FORM_URL`, `PORTFOLIO_1_URL`, `PORTFOLIO_2_URL` constants in `src/App.tsx`.
- **Colors & theme** — CSS custom properties in `:root` at the top of `src/index.css`.
- **Contact email / footer text** — search `portfoliobuilderbusiness@gmail.com` and `© 2024` in `src/App.tsx`.

## License

Private project — © 2024 Portfolio Builder. All rights reserved.
