# Emotional AI Band - Mental Health Monitoring Platform

## Overview

Emotional AI Band is an AI-powered mental health monitoring application that combines wearable technology with advanced psychological analysis. The platform provides real-time emotion detection, health tracking, and emergency alerts for users and their guardians. It features a modern React-based frontend with a futuristic design aesthetic, an Express.js backend with AI integration, and comprehensive health data management.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Technology Stack:**
- React 18 with TypeScript for type-safe component development
- Vite as the build tool for fast development and optimized production builds
- Tailwind CSS with custom design system for styling
- Radix UI component library for accessible, unstyled UI primitives
- shadcn/ui design system with custom "New York" style variant
- Wouter for lightweight client-side routing
- TanStack Query (React Query) for server state management

**Design System:**
The application implements a futuristic AI/tech aesthetic inspired by modern health-tech platforms with the following characteristics:
- Custom color palette featuring Primary Blue (#2979FF) and Accent Cyan (#00E5FF)
- Typography using Inter (primary) and Space Grotesk (headings) from Google Fonts
- Dark mode support with class-based theme switching
- Responsive grid layouts with Tailwind's utility classes
- Custom elevation effects (hover-elevate, active-elevate-2) for interactive elements

**Key Frontend Features:**
- Multi-language support (English, Arabic, Italian) using i18next
- RTL layout support for Arabic language
- Google OAuth authentication flow
- AI-powered chat interface for psychological analysis with image upload capabilities
- Component-based architecture with reusable UI elements
- Responsive design optimized for desktop and mobile viewports

### Backend Architecture

**Technology Stack:**
- Express.js server running on Node.js
- TypeScript for type safety across the backend
- Passport.js for authentication with Google OAuth 2.0 strategy
- Express session management with cookie-based sessions
- OpenAI GPT-4o integration for psychological analysis

**Server Structure:**
The backend follows a modular architecture with separation of concerns:
- `server/index.ts` - Main application entry point with middleware setup
- `server/routes.ts` - API route definitions and handlers
- `server/auth.ts` - Authentication configuration using Passport.js
- `server/ai.ts` - AI integration layer for psychological analysis
- `server/storage.ts` - Data persistence layer with interface-based design
- `server/vite.ts` - Development server integration with HMR support

**Authentication Flow:**
- OAuth 2.0 with Google as the identity provider
- Session-based authentication with HTTP-only cookies
- User profile synchronization (email, name, picture from Google)
- Fallback configuration when OAuth credentials are not set

**API Design:**
RESTful endpoints for:
- Authentication (`/api/auth/*`)
- User profile retrieval (`/api/auth/user`)
- Health data management (`/api/health-data`)
- AI chat interactions (`/api/chat`, `/api/chat/image`)

### Data Storage Solutions

**Database Architecture:**
The application is designed to use PostgreSQL with Drizzle ORM but currently implements an in-memory storage adapter for development:

**Schema Design (shared/schema.ts):**
- `users` table: Stores user profiles with Google OAuth integration
  - Fields: id, email, googleId, name, picture, createdAt
- `healthData` table: Tracks emotional and physical health metrics
  - Fields: id, userId, heartRate, steps, sleepHours, emotionState, stressLevel, recordedAt
  - Foreign key relationship to users table

**ORM Configuration:**
- Drizzle ORM with drizzle-kit for migrations
- Zod schema validation using drizzle-zod integration
- Type-safe database queries with full TypeScript inference
- Migration directory: `./migrations`

**Storage Pattern:**
Interface-based storage abstraction (`IStorage`) allows switching between:
- In-memory storage (`MemStorage`) for development/testing
- Database storage (future implementation) using Drizzle with PostgreSQL
- This pattern enables easy testing and future database provider changes

### AI Integration

**OpenAI Integration:**
The application uses OpenAI's GPT-4o model for advanced psychological analysis with specialized capabilities:

**System Prompt Design:**
Comprehensive psychological analysis prompt that:
- Specializes in mental health support and psychological state assessment
- Analyzes facial expressions, body language, and environmental context from images
- Evaluates voice tone and speech patterns
- Provides evidence-based insights from psychological research
- Maintains professional boundaries and encourages seeking professional help
- References medical frameworks (DSM-5, evidence-based therapy approaches)

**AI Capabilities:**
- Multi-modal analysis supporting text and image inputs
- Vision API integration for analyzing uploaded images
- Contextual conversation history for coherent multi-turn interactions
- Structured response format for actionable insights

**Safety Considerations:**
- Explicit disclaimers that AI is not a replacement for professional diagnosis
- No medication recommendations
- Privacy-focused with confidentiality guidelines
- Empathetic, non-judgmental communication style

## External Dependencies

### Third-Party Services

**Google OAuth 2.0:**
- Used for user authentication and identity management
- Requires GOOGLE_OAUTH_CLIENT_ID and GOOGLE_OAUTH_CLIENT_SECRET
- Callback URL must be configured in Google Cloud Console
- Provides user email, name, and profile picture

**OpenAI API:**
- GPT-4o model for psychological analysis
- Requires OPENAI_API_KEY environment variable
- Supports both text and vision (image analysis) capabilities
- Used for AI chat feature and mental health insights

### Database Service

**PostgreSQL (via Neon):**
- Serverless PostgreSQL using @neondatabase/serverless driver
- Configured via DATABASE_URL environment variable
- WebSocket-based connection for serverless environments
- Required for production deployment

### Frontend Libraries

**UI Component Libraries:**
- Radix UI primitives for 20+ accessible components
- shadcn/ui component collection with Tailwind integration
- Lucide React for icon set
- React Hook Form with Zod resolvers for form validation

**State Management:**
- TanStack Query for server state, caching, and synchronization
- React Context for theme and sidebar state
- Wouter for routing state

**Internationalization:**
- i18next for translation management
- i18next-browser-languagedetector for automatic language detection
- Support for RTL layouts

### Development Tools

**Replit-Specific Integrations:**
- @replit/vite-plugin-runtime-error-modal for error overlay
- @replit/vite-plugin-cartographer for development navigation
- @replit/vite-plugin-dev-banner for development indicators

**Build Tools:**
- Vite 5.0 for frontend bundling and development server
- esbuild for server-side bundling in production
- TypeScript compiler for type checking
- Tailwind CSS with PostCSS for styling
- Drizzle Kit for database migrations

### Environment Variables Required

**Authentication:**
- `GOOGLE_OAUTH_CLIENT_ID` - Google OAuth client identifier
- `GOOGLE_OAUTH_CLIENT_SECRET` - Google OAuth client secret
- `SESSION_SECRET` - Express session encryption key

**AI Services:**
- `OPENAI_API_KEY` - OpenAI API authentication key

**Database:**
- `DATABASE_URL` - PostgreSQL connection string

**Runtime:**
- `NODE_ENV` - Environment mode (development/production)