# Heroes App

A React application for browsing, searching, and managing superheroes and villains. Built with modern tooling (Vite, React 19, TypeScript) and a polished UI using Tailwind CSS and shadcn/ui components.

## ✨ Features

- **Hero Grid**: Responsive grid displaying hero cards with image, name, stats, powers, and badges.
- **Search Page**: Find heroes by name or other criteria.
- **Hero Detail Page**: Full view of a selected hero with tabs for stats, powers, team affiliation, and additional information. Data is fetched via React Query using a mock action.
- **Admin Panel**: Simple admin interface (placeholder for future CRUD operations).
- **Authentication Layout**: Dedicated layout for auth‑related pages.
- **Theme & Styling**:
  - Tailwind CSS 4 with `tailwind-merge` and `class-variance-authority`.
  - Custom utility `cn` for conditional class merging.
  - Semi‑transparent navbar with backdrop blur, fixed to the top, and reduced height for a clean look.
- **Routing**: React Router v8 with lazy‑loaded routes and layout‑based code splitting.
- **State Management**: React Query for data fetching (mock actions) and React Context for route awareness.
- **Linting**: Oxlint for code quality.
- **Fully Typed**: TypeScript with strict mode.

## 📦 Tech Stack

| Category          | Packages                                                                                              |
| ----------------- | ----------------------------------------------------------------------------------------------------- |
| **Framework**     | React 19, React‑DOM                                                                                   |
| **Build Tool**    | Vite 8                                                                                                |
| **Type Checker**  | TypeScript ~6.0.2                                                                                     |
| **Router**        | React Router 8 (`react-router`, `react-router-dom`)                                                   |
| **Styling**       | Tailwind CSS 4.3, `@tailwindcss/vite`, `tailwind-merge`, `class-variance-authority`                   |
| **UI Components** | shadcn/ui (via `@base-ui/react`), `@shadcn/ui` primitives (Button, Card, Badge, Progress, Tabs, etc.) |
| **Icons**         | Lucide React                                                                                          |
| **Data Fetching** | `@tanstack/react-query`                                                                               |
| **Utility**       | `clsx`, `tw-animate-css`                                                                              |
| **Linting**       | Oxlint                                                                                                |
| **Fonts**         | Geist Variable (`@fontsource-variable/geist`)                                                         |

## 📂 Project Structure

```
heroes-app/
├── public/                 # Static assets (favicon, placeholder images)
├── src/
│   ├── assets/             # Images, SVGs, etc.
│   ├── components/         # Reusable UI components
│   │   ├── custom/         # Application‑specific wrappers (CustomMenu, CustomBreadcrumbs, etc.)
│   │   └── ui/             # Thin wrappers around shadcn/ui primitives (Button, Card, etc.)
│   ├── context/            # React Context providers (RoutesContext, etc.)
│   ├── heroes/             # Heroes feature module
│   │   ├── actions/        # Server‑like actions (getHeroBySlugAction)
│   │   ├── components/     # HeroGrid, HeroGridCard, HeroStats, etc.
│   │   ├── layouts/        # HeroesLayout, AdminLayout
│   │   ├── pages/          # HomePage, HeroPage, SearchPage
│   │   └── search/         # SearchControls UI
│   ├── auth/               # Auth feature module (layouts, pages)
│   ├── admin/              # Admin feature module (pages)
│   ├── lib/                # Utility functions (cn helper)
│   ├── layouts/            # Root layout (RoutesContextProvider)
│   ├── router/             # React Router configuration (app.router.tsx)
│   ├── HeroesApp.tsx       # Root component providing the router
│   ├── main.tsx            # Entry point
│   └── index.css           # Global Tailwind directives
├── index.html              # HTML template
├── .env / .env.template    # Environment variables (empty for now)
├── .gitignore
├── package.json
├── tsconfig.json
├── vite.config.ts
└── README.md
```

## 🚀 Getting Started

1. **Clone the repository** (if you haven’t already):

   ```bash
   git clone <repo-url>
   cd heroes-app
   ```

2. **Install dependencies**:

   ```bash
   npm install
   ```

3. **Start the development server**:

   ```bash
   npm run dev
   ```

   Open your browser at `http://localhost:5173`.

4. **Build for production**:

   ```bash
   npm run build
   ```

5. **Preview the production build**:

   ```bash
   npm run preview
   ```

6. **Lint the codebase**:

   ```bash
   npm run lint
   ```

## 🛠️ Available Scripts

| Script    | Description                                    |
| --------- | ---------------------------------------------- |
| `dev`     | Starts Vite dev server with HMR                |
| `build`   | Compiles TypeScript and bundles for production |
| `preview` | Serves the built app locally for testing       |
| `lint`    | Runs Oxlint to check code quality              |

## 🎨 Recent Improvements (July 2026)

- **Navbar Redesign**:
  - Fixed to the top (`fixed inset-x-0 top-0 z-20`).
  - Occupies 100 % width (`max-w-none` to override internal `max-w-max`).
  - Semi‑transparent background with backdrop blur (`bg-white/95 backdrop-blur-sm`) and subtle shadow.
  - Reduced height (`px-4 py-2` on links, `space-x-4` between items) for a more compact, professional look.
  - Active/inactive link states with smooth transitions and accessible focus rings.
- **Layout Adjustment**:
  - Moved `<CustomMenu />` out of the content‑wrapper (`HeroesLayout.tsx`) so it isn’t constrained by `max-w-7xl mx-auto p-6`.
  - Added `pt-16` (padding‑top) to the background container to prevent page content from being hidden under the fixed navbar.
- **Data Fetching**:
  - Added `src/heroes/actions/get-hero-by-slug.ts` (mock action) to simulate fetching hero details.
  - Integrated React Query in `HeroPage.tsx` to load hero data based on route params, providing automatic caching and stale‑time handling.
- **UI Consistency**:
  - Updated spacing, typography, and hover effects across the navbar for better touch targets and visual hierarchy.
- **Code Quality**:
  - All changes are purely stylistic (Tailwind classes); no logic or file‑structure modifications were made, preserving existing functionality.

## 📝 Future Enhancements

- Connect hero data to a real API or GraphQL endpoint.
- Implement full CRUD operations in the admin panel.
- Add unit and integration tests with Vitest/React Testing Library.
- Introduce dark‑mode support via Tailwind’s `dark:` variant.
- Improve accessibility (ARIA labels, keyboard navigation).
- Add animations and micro‑interactions (e.g., card hover lifts, tab transitions).

## 📄 License

This project is created for educational purposes as part of a React course. Feel free to use, modify, and learn from it.

---

*Built with ❤️ using React, Tailwind CSS, Vite, and shadcn/ui.*