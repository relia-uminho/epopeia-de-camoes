# Camões: A Epopeia dos Mares

## Overview

A Portuguese-language text-based adventure and management game that blends the life of Luís Vaz de Camões with the narrative of "Os Lusíadas" (The Lusiads). Players experience historical events from Camões' life during the day, write verses of the epic poem at night, and engage in naval battles during epic phases. The game tracks health, energy, inspiration, and literary glory as players progress through 10 cantos.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter (lightweight client-side router)
- **State Management**: TanStack Query (React Query) for server state
- **Styling**: Tailwind CSS with custom parchment/medieval theme
- **UI Components**: shadcn/ui component library (Radix UI primitives)
- **Animations**: Framer Motion for phase transitions and narrative effects
- **Build Tool**: Vite with React plugin

### Backend Architecture
- **Runtime**: Node.js with Express
- **Language**: TypeScript (ESM modules)
- **API Pattern**: RESTful endpoints defined in shared routes schema
- **Validation**: Zod schemas for request/response validation
- **Game Logic**: Server-side game state management with phase-based mechanics (day/night/epic)

### Data Storage
- **Database**: PostgreSQL
- **ORM**: Drizzle ORM with drizzle-zod for schema validation
- **Schema Location**: `shared/schema.ts` defines game session table
- **Migrations**: Drizzle Kit for database migrations (`drizzle-kit push`)

### Project Structure
- `client/` - React frontend application
- `server/` - Express backend with game logic
- `shared/` - Shared TypeScript types, schemas, and route definitions
- `migrations/` - Database migration files

### Game Mechanics
- **Three Phases**: Day (life events), Night (writing puzzle), Epic (naval combat)
- **Stats**: Health (0-100), Energy (0-100), Inspiration (accumulates), Literary Glory (score)
- **Progression**: 10 cantos to complete the epic poem
- **Win Condition**: Complete all 10 cantos with Camões surviving

### Key Design Patterns
- **Shared Types**: Route definitions and schemas shared between frontend and backend
- **API Hooks**: Custom React hooks (`use-game.ts`) wrap TanStack Query mutations
- **Component Library**: Reusable UI components with consistent theming
- **Server-side State**: All game state persisted in PostgreSQL, client fetches on demand

## External Dependencies

### Database
- **PostgreSQL**: Primary data store via `DATABASE_URL` environment variable
- **connect-pg-simple**: PostgreSQL session storage (available but not currently used)

### UI/Frontend Libraries
- **Radix UI**: Accessible component primitives (dialogs, tooltips, forms, etc.)
- **Framer Motion**: Animation library for smooth transitions
- **Lucide React**: Icon library
- **class-variance-authority**: Component variant styling
- **tailwind-merge/clsx**: Tailwind class utilities

### Backend Libraries
- **Drizzle ORM**: Type-safe database queries
- **Zod**: Runtime validation for API requests
- **Express**: HTTP server framework

### Development Tools
- **Vite**: Frontend build and dev server
- **esbuild**: Server bundling for production
- **TSX**: TypeScript execution for development