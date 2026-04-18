# Suraj Rishab Kumar Portfolio

Futuristic biotechnology portfolio built with React, Tailwind CSS, Framer Motion, Recharts, canvas-based biotech visuals, LocalStorage-powered content management, and EmailJS-ready contact handling.

## Features

- Dark/light mode with glassmorphism UI
- Animated hero with biotech DNA canvas backdrop
- About timeline, skills charts, research dashboards, and animated counters
- Project modal system with poster/document viewer support
- Internship case study with animated process flow
- Conference timeline with interactive map
- Digital lab notebook and fermentation what-if simulator
- Hidden admin route for add/edit/delete on projects, conferences, and experiences
- LocalStorage persistence with instant front-end updates
- Vercel and Netlify SPA routing support

## Quick start

### Direct open

You can open `standalone.html` directly in a browser.

- Main portfolio: `standalone.html`
- Hidden admin console: `standalone.html#/admin`

Important:

- Keep internet enabled when using the direct-open version because React, Framer Motion, Recharts, and EmailJS are loaded from CDN modules.
- Content changes still persist locally through browser LocalStorage.

### Recommended local preview

Use the bundled Vite app when you want the most reliable local preview:

```bash
npm install
npm run dev
```

Then open the local URL shown in the terminal, usually `http://localhost:5173`.

## Optional dev workflow

1. Install dependencies:

```bash
npm install
```

2. Start the development server:

```bash
npm run dev
```

3. Build for production:

```bash
npm run build
```

4. Preview the production build:

```bash
npm run preview
```

## EmailJS setup

Create a `.env` file from `.env.example` and provide:

- `VITE_EMAILJS_SERVICE_ID`
- `VITE_EMAILJS_TEMPLATE_ID`
- `VITE_EMAILJS_PUBLIC_KEY`

If these are not set, the contact form gracefully falls back to opening a pre-filled email draft.

## Admin workflow

- Visit `#/admin` when opening `standalone.html` directly
- Visit `/admin` if you later run the Vite app through a dev/build server
- Add, edit, or delete projects, conferences, and experiences
- Changes are stored in browser LocalStorage and immediately reflected on the main site
- Use the reset button in the admin panel to restore the default portfolio dataset

## Deploy

### Vercel

- Import the repository
- Framework preset: `Vite`
- Build command: `npm run build`
- Output directory: `dist`
- `index.html` is the bundled app entry used for hosting

### Netlify

- Build command: `npm run build`
- Publish directory: `dist`
- `_redirects` is already included for SPA routing

## Content assets

- Resume image: `public/assets/suraj-resume.jpg`
- Profile crop: `public/assets/suraj-profile.jpg`

Swap these with higher-resolution files anytime without changing the component structure.
