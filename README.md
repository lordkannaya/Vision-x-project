# VisionX

VisionX is a React dashboard for visual-analysis workflows. It includes a landing page, dashboard, image and video analyzer demos, analysis history, analytics, project and profile management, subscription settings, and AI chat.

> **Project status:** This repository contains the frontend. Login and registration are UI demos; authentication and backend-powered analysis are not connected. Demo data and user preferences are stored in the browser's `localStorage`.

## Features

- Responsive landing page and application dashboard
- Image and video analysis demo workflows
- Analysis history, analytics, and project views
- AI chat interface
- Profile, subscription, and settings pages
- Light/dark theme preference
- Animated page transitions and client-side routing

## Tech stack

- React 19 and TypeScript
- Vite
- React Router
- Tailwind CSS
- Framer Motion
- Recharts
- Lucide React

## Getting started

Install [Node.js](https://nodejs.org/) and npm, then run:

```bash
npm install
npm run dev
```

Vite prints the local development URL in the terminal.

## Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Type-check the project and create a production build in `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run Oxlint |

## Application routes

| Path | Page |
| --- | --- |
| `/` | Landing |
| `/login` | Login and registration demo |
| `/dashboard` | Dashboard |
| `/image-analyzer` | Image analyzer demo |
| `/video-analyzer` | Video analyzer demo |
| `/analysis-history` | Analysis history |
| `/analytics` | Analytics |
| `/projects` | Projects |
| `/ai-chat` | AI chat |
| `/profile` | Profile |
| `/subscription` | Subscription |
| `/settings` | Settings |

## Project structure

```text
public/          Static assets served as-is
src/
  assets/        Imported assets
  components/    Shared layout and navigation components
  pages/         Route-level screens
  App.tsx        Routes and application providers
  main.tsx       React entry point
  index.css      Global styles
index.html       Vite HTML shell that mounts the React app
```

## Production build

```bash
npm run build
npm run preview
```

The production files are written to `dist/`.

## Deploying to Vercel

Import this repository into Vercel and use the repository root as the project root. Set the build command to `npm run build` and the output directory to `dist`. The included `vercel.json` rewrites client-side routes to the app entry point so routes can be opened directly.

The Vercel deployment serves the frontend only. Connect and configure a backend before relying on authentication or real image/video analysis.
