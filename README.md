# Heroes App

A React application for managing and exploring superheroes and villains, built with React Router, Tailwind CSS, and Shadcn UI components.

## Features

- Browse heroes and villains in a responsive grid layout
- Filter characters by type (All, Favorites, Heroes, Villains)
- View detailed character statistics and powers
- Pagination for easy navigation
- Responsive design with Tailwind CSS
- Modern UI components from Shadcn UI
- Route-based navigation with React Router
- Custom breadcrumbs and navigation menu

## Tech Stack

- **Framework**: React 19 with Vite
- **Routing**: React Router v8
- **Styling**: Tailwind CSS 4.3 with Tailwind Merge
- **UI Components**: Shadcn UI (via `@shadcn/ui` and `@base-ui/react`)
- **Icons**: Lucide React
- **Utilities**: Class Variance Authority, clsx
- **TypeScript**: Strict mode with strict typing
- **Linting**: Oxlint

## Project Structure

```
heroes-app/
├── public/                 # Static assets
├── src/
│   ├── assets/             # Images, icons, etc.
│   ├── components/         # Reusable UI components
│   │   ├── custom/         # Custom components (Breadcrumbs, Menu, etc.)
│   │   └── ui/             # Shadcn UI wrapper components
│   ├── context/            # React context providers
│   ├── heroes/             # Heroes feature module
│   │   ├── components/     # Hero-specific components (cards, grids, stats)
│   │   ├── pages/          # Page components (Home, Hero detail, Search)
│   │   └── layouts/        # Layout components (HeroesLayout, AdminLayout)
│   ├── auth/               # Authentication feature module
│   ├── admin/              # Admin feature module
│   ├── lib/                # Utility functions
│   ├── layouts/            # Root layout components
│   ├── router/             # React Router configuration
│   ├── App.tsx             # Main app component (wrapped in router)
│   └── main.tsx            # Entry point
├── index.html              # HTML template
├── index.css               # Global CSS/Tailwind directives
├── vite.config.ts          # Vite configuration
├── tsconfig.json           # TypeScript configuration
├── package.json            # Dependencies and scripts
└── README.md
```

## Installation

1. Clone the repository
2. Install dependencies:

   ```bash
   npm install
   ```

3. Start the development server:

   ```bash
   npm run dev
   ```

4. Open your browser at `http://localhost:5173`

## Available Scripts

- `npm run dev` - Start development server with Vite
- `npm run build` - Build for production using TypeScript and Vite
- `npm run preview` - Preview production build locally
- `npm run lint` - Run Oxlint for code quality checks

## Environment Variables

Create a `.env` file based on `.env.template` if needed for API keys or configuration.

## Design Decisions

- **Component Architecture**: Follows a feature-first structure where each feature (heroes, auth, admin) contains its own components, pages, and layouts.
- **Styling**: Uses Tailwind CSS with custom CSS variables for theme colors. Shadcn UI primitives are wrapped in custom components for consistent styling.
- **State Management**: Uses React Context for shared state where appropriate (see `/src/context`).
- **Routing**: Code-split route loading with React.lazy for better initial load performance.
- **Type Safety**: Strict TypeScript configuration with explicit typing throughout.

## Custom Components

- **CustomBreadcrumbs**: Generates breadcrumb navigation from the current route
- **CustomMenu**: Main application navigation menu
- **CustomoJumbotron**: Hero section with title and description
- **CustomPagination**: Reusable pagination component
- **HeroGridCard**: Reusable card component for displaying character information
- **HeroStats**: Statistics dashboard showing key metrics

## UI Components Wrapper

All Shadcn UI components are wrapped in `/src/components/ui/` to allow for easy customization and consistent application of the `cn` utility (class-variance-authority + tailwind-merge).

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is for educational purposes as part of a React course.

---

_Built with ❤️ using React, Tailwind CSS, and Vite_

