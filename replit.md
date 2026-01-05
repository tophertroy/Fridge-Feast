# The AI Kitchen - Recipe Generator

## Overview

The AI Kitchen is a recipe generation web application that uses AI to create elegant recipes from user-provided ingredients. Users enter pantry items, and the system generates three distinct recipes using OpenAI's GPT model. The application features a retro-elegant design aesthetic with a parchment/vintage cookbook visual style.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React with TypeScript, bundled with Vite
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: TanStack React Query for server state and caching
- **UI Components**: shadcn/ui component library built on Radix UI primitives
- **Styling**: Tailwind CSS with custom CSS variables for theming
- **Animations**: Framer Motion for smooth UI transitions
- **Design System**: Custom retro-elegant theme with serif fonts (Playfair Display), script fonts (Great Vibes), and a wine-red/gold/parchment color palette

### Backend Architecture
- **Framework**: Express.js with TypeScript
- **API Design**: RESTful endpoints defined in `shared/routes.ts` with Zod schema validation
- **Build System**: esbuild for server bundling, Vite for client bundling
- **Development**: Hot module replacement via Vite dev server with proxy to Express

### Data Storage
- **Database**: PostgreSQL with Drizzle ORM
- **Schema Location**: `shared/schema.ts` contains table definitions
- **Migrations**: Drizzle Kit for schema migrations (`db:push` command)
- **Pattern**: Repository pattern with storage abstraction in `server/storage.ts`

### AI Integration
- **Provider**: OpenAI API (via Replit AI Integrations)
- **Model**: GPT-5.1 for recipe generation
- **Response Format**: Structured JSON output with recipe details (title, description, ingredients, instructions, cooking time, difficulty)
- **Additional Integrations**: Image generation and chat capabilities available in `server/replit_integrations/`

### Project Structure
```
client/           # React frontend
  src/
    components/   # UI components including shadcn/ui
    hooks/        # Custom React hooks
    pages/        # Page components
    lib/          # Utilities and query client
server/           # Express backend
  replit_integrations/  # AI integration modules (batch, chat, image)
shared/           # Shared code between client and server
  schema.ts       # Database schema
  routes.ts       # API route definitions with Zod schemas
```

## External Dependencies

### Database
- **PostgreSQL**: Primary database, connection via `DATABASE_URL` environment variable
- **Drizzle ORM**: Type-safe database queries and schema management
- **connect-pg-simple**: Session storage for Express sessions

### AI Services
- **OpenAI API**: Recipe generation via Replit AI Integrations
- **Environment Variables**: 
  - `AI_INTEGRATIONS_OPENAI_API_KEY`
  - `AI_INTEGRATIONS_OPENAI_BASE_URL`

### Key NPM Packages
- **Frontend**: React, TanStack Query, Radix UI, Framer Motion, Tailwind CSS
- **Backend**: Express, Drizzle ORM, Zod, OpenAI SDK
- **Build Tools**: Vite, esbuild, TypeScript