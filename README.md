# Anggit Sulistyo — Portfolio

A personal portfolio for Anggit Sulistyo, built with React, TypeScript, and Vite. It presents software development projects, experience, skills, and a creative portfolio view with an animated book transition.

## Features

- Developer portfolio with project, about, skills, and contact sections
- Toggleable creative portfolio view
- Responsive layout and scroll reveal effects
- SEO and social sharing metadata in `index.html`

## Tech stack

- React 19
- TypeScript 6
- Vite 8
- Tailwind CSS 4 (Vite plugin)
- Lucide and React Icons

## Getting started

### Requirements

- Node.js compatible with the installed Vite version
- npm

### Install and run locally

```bash
npm install
npm run dev
```

Vite prints the local development URL in the terminal (usually `http://localhost:5173`).

## Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server with hot reload |
| `npm run build` | Type-check the project and create a production build in `dist/` |
| `npm run preview` | Serve the production build locally for review |
| `npm run lint` | Run ESLint across the project |

## Project structure

```text
src/
├── components/   # Page sections and navigation
├── data/         # Skills and project data
├── hooks/        # Shared React hooks
├── styles/       # Component and layout styles
├── App.tsx       # Portfolio views and page composition
└── main.tsx      # React application entry point
public/           # Static assets served from the site root
```

## Production build

Create and preview a production build locally:

```bash
npm run build
npm run preview
```

The generated static site is in `dist/`. Deploy that directory to a static hosting provider configured to serve a single-page Vite app. No hosting provider or deployment workflow is configured in this repository.

## Updating portfolio content

- Project cards are currently authored in `src/components/Projects.tsx`; related project data is also collected in `src/data/projects.ts`.
- Skills are displayed in `src/components/Skills.tsx`, with data in `src/data/skills.ts`.
- Page title, description, theme color, and social sharing metadata live in `index.html`.
- Static images and icons live in `public/` and `src/assets/`.
