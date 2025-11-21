# A.I.R. - Autonomous Investment Reagent

## Overview

A.I.R. (Autonomous Investment Reagent) is an emotion-driven financial intelligence platform that helps users make better investment decisions through AI-powered insights. The application combines market sentiment analysis with conversational AI to provide an intuitive, emoji-driven dashboard experience. Instead of presenting complex financial data, A.I.R. translates market emotions into visual indicators and actionable investment suggestions.

The platform features:
- **Company Sentiment Analysis**: Search any company and receive emotion-powered analysis with AI-driven market insights
- **Market Overview**: Global market mood visualization with sector-wise sentiment tracking
- **Portfolio Intelligence**: AI-powered portfolio analysis with rebalancing suggestions based on emotion-driven risk assessment
- **Conversational Investment Planner**: Chat-based interface for personalized financial planning

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Technology Stack**:
- **React 18** with TypeScript for type-safe component development
- **Vite** as the build tool and development server
- **Wouter** for lightweight client-side routing
- **TanStack Query (React Query)** for server state management and data fetching
- **Framer Motion** for UI animations and transitions
- **Recharts** for financial data visualizations

**UI Design System**:
- **shadcn/ui** component library built on Radix UI primitives
- **Tailwind CSS** for utility-first styling with custom design tokens
- **Typography**: Inter for UI elements, JetBrains Mono for numerical data
- **Design Philosophy**: "Clarity with Personality" - balancing professional fintech aesthetics with emoji-driven emotional indicators
- Custom theme system supporting light/dark modes with CSS variables

**Component Architecture**:
- Functional components with React hooks
- Separation of concerns: pages, UI components, utilities, and hooks
- Path aliases for clean imports (`@/`, `@shared/`, `@assets/`)
- Responsive design with mobile-first approach

**Responsive Design Implementation**:
- **Mobile-First Strategy**: All layouts built for 360px+ screens first, then enhanced for larger viewports
- **Breakpoints**: Follows Tailwind's default breakpoints (sm: 640px, md: 768px, lg: 1024px, xl: 1280px)
- **Touch-Friendly UI**: All interactive elements meet 44px+ minimum touch target size
- **Responsive Typography**: Text scales across 5 breakpoints (text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl)
- **Flexible Layouts**: 
  - Navigation adapts with simplified labels on mobile
  - Hero CTAs stack vertically on mobile (flex-col sm:flex-row)
  - Search bar converts to stacked layout on small screens
  - Grids adapt: 1 column (mobile) → 2 columns (tablet) → 3 columns (desktop)
- **Adaptive Spacing**: Section padding scales (py-16 sm:py-20 lg:py-32) and card padding adjusts (p-6 sm:p-8 lg:p-10)
- **Overflow Prevention**: Strategic use of overflow-x-hidden to prevent horizontal scroll from glow effects
- **Responsive Components**: EmotionGraph3D uses responsive heights (h-[240px] sm:h-[280px] md:h-[320px] lg:h-[360px])
- **Testing**: Verified across 360px, 375px, 768px, and 1280px viewports using Playwright

**Key Pages**:
1. **Home**: Landing page with company search and feature showcase
2. **Company**: Detailed sentiment analysis for individual companies
3. **Market**: Market-wide sentiment overview with indices and sector analysis
4. **Portfolio**: User portfolio management with AI suggestions
5. **Planner**: Conversational AI investment planning interface

### Backend Architecture

**Technology Stack**:
- **Node.js** with **Express.js** for the API server
- **TypeScript** for type safety across the stack
- **Drizzle ORM** for database interactions
- **Zod** for runtime schema validation

**API Design**:
RESTful endpoints following resource-based patterns:
- `GET /api/company/:name` - Retrieve company sentiment data
- `GET /api/market` - Fetch market overview with sentiment timeline
- `POST /api/portfolio` - Analyze user portfolio and generate AI suggestions
- `POST /api/planner` - Conversational AI endpoint for investment planning

**Data Management**:
- In-memory storage implementation (`MemStorage`) for development
- Structured for easy migration to PostgreSQL with Drizzle ORM
- Session management with `connect-pg-simple` for production readiness
- Mock data system for development and testing

**Server Features**:
- Request/response logging middleware
- JSON body parsing with raw body preservation for webhooks
- CORS and security middleware ready for production
- Hot module replacement in development via Vite integration

### Database Architecture

**ORM and Migrations**:
- **Drizzle Kit** configured for PostgreSQL dialect
- Schema-first approach with TypeScript definitions in `shared/schema.ts`
- Migration files stored in `/migrations` directory
- Environment-based database URL configuration

**Schema Design** (Prepared but not yet implemented):
- User management with session storage
- Shared schema validation using Zod
- Type-safe database queries through Drizzle ORM

**Current Data Models**:
- `CompanySentiment`: Company-specific sentiment with price trends and news
- `MarketOverview`: Market indices, sector sentiment, and timeline data
- `PortfolioAnalysis`: Holdings analysis with gain/loss tracking and AI suggestions
- `ChatMessage`: Conversational AI message structure

### Design System

**Visual Language**:
- Emotion-driven UI with emoji sentiment indicators (😄, 😊, 😐, 😕, 😢)
- Gradient text treatments for hero sections
- Card-based layouts with consistent spacing (p-6, p-8)
- Shadow system for depth perception (shadow-xs, shadow-sm, shadow-md, shadow-lg)

**Layout System**:
- Max-width container: 7xl (max-w-7xl)
- Responsive grid: 12-column on desktop, adaptive on mobile
- Spacing primitives: 4, 6, 8, 12, 16 (Tailwind units)
- Dashboard cards: 3-column grid (lg:grid-cols-3, md:grid-cols-2, grid-cols-1)

**Color System**:
- Semantic color tokens via CSS custom properties
- Chart colors: 5-color palette for data visualization
- Border and elevation system for depth
- Theme-aware with light/dark mode support

### State Management

**Client State**:
- React Query for server state caching and synchronization
- Custom hooks for shared logic (e.g., `use-mobile`, `use-toast`)
- Local component state for UI interactions

**Server State**:
- Query invalidation strategy for real-time updates
- Optimistic updates for better UX
- Error handling with toast notifications

## External Dependencies

### AI and Data Services

**Google Gemini AI**:
- Package: `@google/genai` (v1.29.0)
- Purpose: Conversational AI for investment planning and sentiment analysis
- Integration point: `/api/planner` endpoint for chat-based interactions

### Database and ORM

**Neon Database**:
- Package: `@neondatabase/serverless` (v0.10.4)
- PostgreSQL serverless database provider
- Connection managed via DATABASE_URL environment variable

**Drizzle ORM**:
- Packages: `drizzle-orm` (v0.39.1), `drizzle-zod` (v0.7.0), `drizzle-kit`
- Type-safe database queries and migrations
- Schema validation integration with Zod

### UI Component Libraries

**Radix UI**:
- Complete set of unstyled, accessible UI primitives
- 20+ component packages for dialogs, dropdowns, tooltips, etc.
- Foundation for shadcn/ui component system

**Additional UI Libraries**:
- `recharts`: Data visualization and charting
- `cmdk`: Command palette interface
- `vaul`: Drawer component (imported as "Drawer")
- `embla-carousel-react`: Carousel functionality
- `react-day-picker`: Date selection
- `input-otp`: OTP input component

### Styling and Animation

**Core Styling**:
- `tailwindcss`: Utility-first CSS framework
- `autoprefixer`: CSS vendor prefixing
- `tailwind-merge` & `clsx`: Class name utilities
- `class-variance-authority`: Component variant management

**Animation**:
- `framer-motion`: Production-ready animation library for React

### Development Tools

**Build and Development**:
- `vite`: Next-generation frontend tooling
- `@vitejs/plugin-react`: React plugin for Vite
- `esbuild`: JavaScript bundler for production builds
- `tsx`: TypeScript execution for development server

**Replit Integration**:
- `@replit/vite-plugin-runtime-error-modal`: Error overlay
- `@replit/vite-plugin-cartographer`: Development tooling
- `@replit/vite-plugin-dev-banner`: Development banner

**Type Safety**:
- `typescript`: Type checking and compilation
- `zod`: Runtime type validation
- `@hookform/resolvers`: Form validation with Zod integration

### Form Management

**React Hook Form**:
- `react-hook-form`: Performant form validation
- `@hookform/resolvers`: Validation resolver for Zod schemas

### Session Management

**Authentication Infrastructure** (Prepared):
- `express-session`: Session middleware for Express
- `connect-pg-simple`: PostgreSQL session store
- Cookie-based session management ready for implementation

### Utilities

**Date and Time**:
- `date-fns` (v3.6.0): Modern date utility library

**Identifiers**:
- `nanoid`: Unique ID generation for client-side operations

**Source Maps**:
- `@jridgewell/trace-mapping`: Source map parsing for error tracking