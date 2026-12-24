# VisionX

[**Live Demo**](https://vision-x-project-teal.vercel.app/)

VisionX is a React dashboard for visual-analysis workflows. It includes a landing page, dashboard, image and video analyzer demos, analysis history, analytics, project and profile management, subscription settings, and AI chat.

> **Project status:** This repository contains the frontend. Login and registration are UI demos; authentication and backend-powered analysis are not connected. Demo data and user preferences are stored in the browser's `localStorage`.

## Features

- Responsive landing page with navigation to the application
- Dashboard with overview cards, charts, activity, and quick navigation
- Image and video upload flows with file previews and demo analysis results
- Analysis history with search, filters, and record management
- Analytics dashboard with charts and selectable time periods
- Project creation, search, filtering, progress views, and deletion
- AI chat interface with browser-local conversation history
- Profile editing and photo upload
- Subscription plan and billing-period selection UI
- Settings and light/dark theme preferences saved in the browser
- Animated page transitions and direct client-side routes

Authentication and image/video analysis are demo interfaces; no backend service is connected.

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
.
├── public/                 Static assets served as-is
├── src/
│   ├── assets/             Imported images and assets
│   ├── components/         Shared layout, navigation, and UI
│   ├── pages/              Landing, dashboard, analyzers, and other screens
│   ├── App.css             App-level styles
│   ├── App.tsx             Routes, theme provider, and page transitions
│   ├── ThemeContext.ts     Theme context
│   ├── ThemeProvider.tsx   Theme state and persistence
│   ├── index.css           Global styles
│   └── main.tsx            React entry point
├── .gitignore
├── .oxlintrc.json          Oxlint configuration
├── index.html              Vite HTML shell
├── package.json            Dependencies and npm scripts
├── package-lock.json       Locked dependency versions
├── tsconfig*.json          TypeScript configuration
├── vercel.json             SPA route rewrites for Vercel
└── vite.config.ts          Vite configuration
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
