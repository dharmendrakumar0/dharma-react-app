# AGENTS.md

Guidance for AI agents working in this repository (`frontend/`, the React UI of ConstructionApp).

## Detected Tech Stack

| Area | Detected |
|---|---|
| Framework | React 19 (`react`, `react-dom`) with `StrictMode` |
| Build tool | Vite 8 + `@vitejs/plugin-react` (`vite.config.js`) |
| Language | **JavaScript (JSX)**. No `tsconfig.json`; `@types/react` is only for editor hints |
| Routing | `react-router-dom` 7 |
| UI / Styling | Bootstrap 5 + `react-bootstrap`, custom SCSS (`sass-embedded`) in `src/assets/css/style.scss` |
| Linter | `oxlint` (`.oxlintrc.json`: `react`, `oxc` plugins; `react/rules-of-hooks` = error) |
| Type checker | None |
| Test runner | **None installed.** Default to Vitest + React Testing Library + jsdom when tests are requested (see below) |
| Package manager | npm (`package-lock.json`) |

## Folder Conventions

```
src/
  main.jsx                 # entry point
  App.jsx                  # router and top-level layout
  assets/
    css/style.scss         # global styles
    images/                # images and SVGs
  components/
    common/                # shared pieces (Header, Footer)
    frontend/              # public site pages (Home, About, Services, Projects, Blog, Contact)
    backend/               # admin area (Login)
public/                    # static files served as-is
dist/                      # build output - never edit
```

- One component per file, PascalCase filename with `.jsx` extension, default export.
- Place new public pages in `components/frontend/`, admin pages in `components/backend/`, and reusable UI in `components/common/`.
- Custom hooks go in `src/hooks/` (`useXxx.js`), API helpers in `src/services/`, when needed.
- Tests sit next to the source as `Name.test.jsx`.
- Never edit `node_modules/` or `dist/`.

## Commands (run from `frontend/`)

| Task | Command |
|---|---|
| Install | `npm install` |
| Dev server | `npm run dev` |
| Build | `npm run build` |
| Lint | `npm run lint` |
| Preview build | `npm run preview` |
| Test | not configured. To add: `npm i -D vitest jsdom @testing-library/react @testing-library/jest-dom @testing-library/user-event`, add `"test": "vitest run"` and `test: { environment: 'jsdom', globals: true }` in `vite.config.js` |

"Zero errors" means `npm run lint` and `npm run build` both pass.

## React Best Practices

- Use function components and hooks only. Follow the Rules of Hooks.
- Keep components small and focused; extract logic into custom hooks.
- Declare complete `useEffect`/`useMemo`/`useCallback` dependency arrays, and clean up subscriptions and timers.
- Derive state instead of duplicating it; do not store values computable from props or state.
- Use stable, unique `key`s (never array index for dynamic lists).
- Avoid unnecessary re-renders: avoid inline object/array/function props on memoized children, and use `React.memo`/`useMemo` only where measured or clearly useful.
- Lazy-load route-level pages with `React.lazy` + `Suspense` when bundles grow.
- Prefer `react-bootstrap` components and Bootstrap utility classes; put custom styles in SCSS, not inline styles.
- Accessibility: semantic elements, `alt` text on images, labels on form inputs, keyboard-operable controls.
- Do not use `dangerouslySetInnerHTML` with unsanitized content. Never store secrets in the frontend code; use `import.meta.env.VITE_*` for non-secret config only.
- Do not store auth tokens in `localStorage`; prefer httpOnly cookies set by the backend.
- Keep `react/only-export-components` clean: component files export components only.

## Agent Workflow

Planner → Developer → Code Reviewer → Security Reviewer → Test Engineer. Agent definitions live in `.github/agents/`. Each agent may hand off to the next, and reviewers can hand back to the Developer for fixes.
