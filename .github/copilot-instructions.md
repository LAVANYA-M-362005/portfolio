<!-- .github/copilot-instructions.md: guidance for AI coding agents working on this repo -->
# Quick agent guide — my_portfolio

Purpose: give an AI coding agent the precise, actionable knowledge needed to work on this small Vite + React + Tailwind portfolio.

- **Big picture**: Single-page React app built with Vite. Entry is `src/main.jsx` which mounts `App` into `index.html`'s `#root`. Styling is Tailwind configured in `tailwind.config.cjs` and imported from `src/index.css`. Static assets (images) live under `public/` and are referenced with root paths like `/images/...`.

- **Key files**:
  - `package.json` — dev scripts: `npm run dev` (vite), `npm run build`, `npm run preview`, `npm run lint`.
  - `vite.config.js` — standard Vite + React plugin.
  - `src/main.jsx` — app bootstrap.
  - `src/App.jsx` — top-level component; imports `./components/Navbar`.
  - `src/components/Navbar` — component file (note: this project contains a component file without `.jsx` extension; imports use `./components/Navbar`).
  - `src/data/data.jsx` — canonical source for navigation, skills, projects and social links (`navItems`, `skillsData`, `projects`, `socialLinks`).
  - `src/index.css`, `postcss.config.cjs`, `tailwind.config.cjs` — Tailwind/PostCSS setup.
  - `eslint.config.js` — lint rules and file patterns.

- **Build / dev / lint workflows** (copy-paste):
```bash
npm install
npm run dev      # starts Vite dev server
npm run build    # production bundle
npm run preview  # preview built site locally
npm run lint     # run ESLint (configured in eslint.config.js)
```

- **Project-specific conventions & patterns**
  - Components are simple React functional components returning JSX. Files may omit `.jsx` extension (see `src/components/Navbar`). Import paths are plain (e.g. `import Navbar from './components/Navbar'`).
  - Data-driven UI: `src/data/data.jsx` centralizes static content (nav, skills, projects). When changing UI labels or icons, prefer modifying these exports.
  - Styling: use Tailwind utility classes in JSX; global CSS lives in `src/index.css` which imports Tailwind directives and a Google Font.
  - Scroll behavior: `Navbar` adds a `scroll` listener to compute `activeSection` by reading DOM `section` elements — stay careful when changing section id names or section markup.

- **Integration points / external dependencies**
  - React 19 and Vite. The repo imports many icons from `react-icons` in `src/data/data.jsx`. Confirm `react-icons` is installed: I noticed `package.json` currently does not list `react-icons` — add it if missing (`npm i react-icons`).
  - Public assets referenced by path (e.g. `/images/portfolio.png`) should be placed under `public/`.

- **Code examples to follow**
  - Read nav items from central data:
```js
// src/App.jsx imports Navbar
import Navbar from './components/Navbar'
// src/components/Navbar reads navItems from src/data/data.jsx
```
  - Example change: to add a new nav item, edit `src/data/data.jsx` → `navItems`.

- **Linting / file patterns**
  - ESLint is configured via `eslint.config.js` for `**/*.{js,jsx}`. Rule: unused vars are ignored when they start with capital letters or underscore pattern (`^[A-Z_]`). Run `npm run lint` before pushing.

- **Known quirks / gotchas**
  - Component filename `src/components/Navbar` has no extension. Vite resolves it, but maintainers may prefer adding `.jsx` for clarity. Do not rename files without checking imports.
  - `src/data/data.jsx` uses many `react-icons` imports; ensure dependency present or tests/build will fail.

- **When to ask the human**
  - If you plan to rename or move `src/components/Navbar` (extensionless), ask before changing imports across files.
  
If anything here is unclear or you'd like additional examples (component tests, new sections to document), tell me which area to expand. Drafted by reading `package.json`, `vite.config.js`, `src/main.jsx`, `src/App.jsx`, `src/components/Navbar`, `src/data/data.jsx`, `src/index.css`, `tailwind.config.cjs`, `postcss.config.cjs`, `eslint.config.js`.
