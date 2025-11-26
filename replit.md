# Teqnest E-Commerce Platform

## Overview

Teqnest is an e-commerce platform for mobile accessories and tech products, built as a pixel-perfect replication of the Dynamite Accessories website. The platform features a customer-facing storefront and an administrative panel for managing products, orders, categories, and users. The application is built with a React frontend using shadcn/ui components, an Express backend, and session-based authentication for admin users.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Build Tool**
- React 18 with TypeScript for type safety
- Vite as the build tool and dev server for fast HMR (Hot Module Replacement)
- Client-side routing using `wouter` for lightweight navigation

**UI Component Library**
- shadcn/ui components based on Radix UI primitives
- Tailwind CSS for styling with custom design tokens
- Component structure follows the "new-york" style variant
- Dark mode support with CSS variable-based theming

**State Management**
- TanStack Query (React Query) for server state management
- Custom query client configuration with credentials-based fetching
- Local React state for UI interactions

**Design System**
- Custom color scheme with primary cyan/teal accent (#188 85% 50%)
- Dark theme base (#0a1628 background, #0d2847 elevated surfaces)
- Hover and active elevation effects for interactive elements
- Responsive grid layouts (4 columns desktop → 2-3 tablet → 1-2 mobile)

### Backend Architecture

**Server Framework**
- Express.js with TypeScript
- Separate entry points for development (`index-dev.ts`) and production (`index-prod.ts`)
- Development mode integrates Vite middleware for HMR
- Production mode serves pre-built static files

**Authentication & Sessions**
- Session-based authentication using `express-session`
- MemoryStore for session persistence in development
- Admin-only routes protected with `requireAdmin` middleware
- Session cookies with httpOnly and secure flags in production

**API Design**
- RESTful API endpoints under `/api` namespace
- Admin routes require authenticated sessions
- CRUD operations for products, categories, orders, and admin users
- Dashboard stats aggregation endpoint

### Data Layer

**ORM & Database**
- Drizzle ORM for type-safe database operations
- PostgreSQL as the database (via Neon serverless connector)
- Schema validation using Drizzle-Zod integration
- Migration management through drizzle-kit

**Database Schema**
- `users` - Basic user accounts (username/password)
- `admin_users` - Administrative users with role-based access
- `categories` - Product categorization with slugs and images
- `products` - Product catalog with pricing, images, visibility toggles
- `orders` - Order tracking with status and payment information
- `customers` - Customer information linked to orders

**Data Access Pattern**
- Storage abstraction layer (`IStorage` interface) for database operations
- In-memory implementation for development/testing
- Hashed password storage using Node.js crypto module
- UUID-based primary keys for all entities

### Project Structure

```
client/              # Frontend React application
  src/
    components/      # Reusable UI components
      ui/           # shadcn/ui base components
      admin/        # Admin panel components
    pages/          # Route-level page components
    lib/            # Utilities and query client
    hooks/          # Custom React hooks
    index.css       # Global styles and CSS variables

server/             # Backend Express application
  app.ts            # Express app configuration
  routes.ts         # API route definitions
  storage.ts        # Data access layer
  index-dev.ts      # Development server
  index-prod.ts     # Production server

shared/             # Shared types and schemas
  schema.ts         # Drizzle schema and Zod validators

attached_assets/    # Static image assets
```

### Build & Deployment

**Development Workflow**
- `npm run dev` - Runs Vite dev server with Express backend
- Hot module replacement for instant feedback
- TypeScript checking via `tsc --noEmit`

**Production Build**
- `npm run build` - Builds both frontend (Vite) and backend (esbuild)
- Frontend bundled to `dist/public`
- Backend bundled to `dist/index.js`
- `npm start` - Runs production server

**Module System**
- ESM (ECMAScript Modules) throughout
- Path aliases for clean imports (`@/` for client, `@shared/` for shared code)
- Bundler module resolution for maximum compatibility

## External Dependencies

### UI & Component Libraries
- **Radix UI** - Headless component primitives (accordion, dialog, dropdown, etc.)
- **shadcn/ui** - Pre-styled component library built on Radix
- **Tailwind CSS** - Utility-first CSS framework
- **Lucide React** - Icon library
- **cmdk** - Command menu component
- **embla-carousel-react** - Carousel/slider component
- **react-day-picker** - Date picker component
- **vaul** - Drawer component

### Data & State Management
- **TanStack Query** - Server state management and caching
- **React Hook Form** - Form state and validation
- **Zod** - Schema validation
- **Drizzle ORM** - Type-safe database ORM
- **Drizzle-Zod** - Schema-to-Zod integration

### Backend Services
- **Express** - Web server framework
- **express-session** - Session middleware
- **memorystore** - In-memory session store
- **@neondatabase/serverless** - PostgreSQL driver for Neon
- **connect-pg-simple** - PostgreSQL session store (dependency, not yet active)

### Development Tools
- **Vite** - Frontend build tool and dev server
- **esbuild** - Backend bundler for production
- **TypeScript** - Type checking
- **@replit/vite-plugin-*** - Replit-specific development plugins

### Fonts & Typography
- Google Fonts integration (Architects Daughter, DM Sans, Fira Code, Geist Mono)
- Configured via HTML link tags in `client/index.html`

### Notable Design Decisions

**Session Storage**: Currently using MemoryStore which doesn't persist across server restarts. The dependency `connect-pg-simple` is installed but not yet configured, suggesting a future migration to PostgreSQL-backed sessions for production persistence.

**Asset Management**: Static assets stored in `attached_assets/` with generated product images and brand icons. Vite configured with `@assets` alias for easy imports.

**Authentication Strategy**: Admin-only authentication with no public user registration flow implemented. Public users can browse and view products without authentication.

**Styling Approach**: Pixel-perfect replication target suggests strict adherence to reference design (Dynamite Accessories website). Custom CSS variables in `index.css` override shadcn defaults for precise color matching.