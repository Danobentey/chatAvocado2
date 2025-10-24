# AI Sales Assistant Platform - Development Guide

This project is a full-stack AI workflow platform for small business lead automation through WhatsApp, built with Elixir/Phoenix backend and SvelteKit frontend.

## Architecture Overview

- **Backend**: Elixir/Phoenix API with PostgreSQL, using Oban for background jobs
- **Frontend**: SvelteKit with TypeScript and TailwindCSS
- **AI Integration**: OpenAI GPT-4 with function calling for structured actions
- **External APIs**: WhatsApp Cloud API for messaging
- **Deployment**: Fly.io or Render with production monitoring

## Key Components

### Phoenix Backend Structure
- `lib/chat_avocado/` - Core business logic modules
- `lib/chat_avocado_web/` - Phoenix web layer (controllers, channels, views)
- `lib/chat_avocado/ai/` - AI integration and prompt orchestration
- `lib/chat_avocado/messaging/` - WhatsApp API integration
- `lib/chat_avocado/scheduling/` - Appointment booking logic
- `priv/repo/migrations/` - Database schema migrations

### SvelteKit Frontend Structure
- `src/routes/` - Page routes and API endpoints
- `src/lib/components/` - Reusable Svelte components
- `src/lib/stores/` - Svelte stores for state management
- `src/lib/api/` - Backend API client functions
- `src/lib/types/` - TypeScript type definitions

## Development Patterns

### Phoenix API Design
- Use Phoenix contexts for business logic separation (Messaging, Scheduling, AI)
- Implement real-time updates via Phoenix Channels for dashboard
- Structure API responses consistently: `%{data: result, status: :ok}` or `%{error: message, status: :error}`
- Use Ecto changesets for all data validation

### AI Integration Patterns
- Store conversation context in PostgreSQL with message history
- Use OpenAI function calling for structured actions (booking, scheduling)
- Implement fallback responses for AI failures
- Log all AI interactions for debugging and cost tracking

### SvelteKit Conventions
- Use `$lib/` alias for imports from `src/lib/`
- Implement real-time updates via WebSocket stores
- Use TypeScript interfaces for all API responses
- Handle loading states with Svelte's reactive declarations

## Critical Workflows

### Message Processing Flow
1. WhatsApp webhook → Phoenix controller
2. AI intent detection → structured extraction
3. Business logic execution → database updates
4. Response generation → WhatsApp API
5. Real-time dashboard updates via channels

### Background Job Patterns
- Use Oban workers for follow-up messages and retries
- Implement rate limiting per business in job scheduling
- Store job metadata for monitoring and debugging

## Database Schema Patterns

### Core Entities
- `businesses` - Business accounts with WhatsApp credentials
- `conversations` - WhatsApp chat threads with AI context
- `messages` - Individual messages with AI processing metadata
- `appointments` - Scheduled bookings with confirmation status
- `schedules` - Business availability and booking rules

### Key Relationships
- Messages belong to conversations and businesses
- Appointments link to conversations for context tracking
- Use UUID primary keys for external API integration

## Security Considerations

- Store all API keys (OpenAI, WhatsApp) as environment variables
- Implement rate limiting per business to prevent abuse
- Sanitize all user input before AI processing to prevent prompt injection
- Use HTTPS in production with proper CORS configuration

## Testing Approach

- Phoenix: Use ExUnit with `Phoenix.ConnTest` for API endpoints
- SvelteKit: Use Vitest for unit tests and Playwright for E2E
- AI Integration: Mock OpenAI responses for consistent testing
- Background Jobs: Test Oban workers with `Oban.Testing`

## Deployment Requirements

- Configure PostgreSQL with proper indexes for message queries
- Set up environment variables for all external API credentials
- Configure Oban queues for different job types (immediate, scheduled)
- Enable Phoenix LiveDashboard for production monitoring

## Common Gotchas

- WhatsApp API has strict rate limits - implement proper queuing
- AI responses can be inconsistent - always validate structured outputs
- Phoenix Channels require proper authentication for dashboard updates
- SvelteKit SSR requires careful handling of browser-only APIs

## File Organization

When creating new features:
1. Start with Phoenix context and schema
2. Add API endpoints in appropriate controller
3. Create SvelteKit API routes if needed
4. Build frontend components with TypeScript
5. Add background jobs for async processing
6. Write tests for all business logic

Focus on the core workflow: WhatsApp message → AI processing → business action → dashboard update.

## MVP Development Roadmap

### Phase 1: Foundation
1. **Project Setup & Scaffolding** - Initialize Phoenix/SvelteKit monorepo with proper directory structure, dependencies, and configuration files
2. **Database Schema & Migrations** - Create PostgreSQL schema for businesses, conversations, messages, appointments, and schedules
3. **Phoenix Contexts & Models** - Implement core Phoenix contexts (Messaging, Scheduling, AI) with Ecto schemas and changesets
4. **WhatsApp API Integration** - Set up WhatsApp Cloud API client, webhook handling, and outbound message sending

### Phase 2: Core Backend
5. **OpenAI Integration & Prompt Engineering** - Implement GPT-4 client with function calling for intent detection and structured extraction
6. **Core Message Processing Pipeline** - Build the main workflow: WhatsApp webhook → AI processing → business logic → response
7. **Phoenix API Endpoints** - Create REST API endpoints for frontend with consistent JSON responses
8. **Oban Background Jobs Setup** - Configure job queues for follow-up messages and retries

### Phase 3: Frontend Development
9. **SvelteKit Frontend Scaffolding** - Set up SvelteKit with TypeScript, TailwindCSS, and API client functions
10. **Dashboard UI Components** - Build conversation list, message thread, appointment calendar, and analytics widgets
11. **Real-time Updates via Phoenix Channels** - Implement live dashboard updates and WebSocket stores

### Phase 4: Advanced Features
12. **Authentication & Authorization** - Add business owner authentication and route protection
13. **Appointment Scheduling Logic** - Implement schedule management, availability checking, and booking flow
14. **Follow-up Automation System** - Build daily job for inactive leads and AI follow-up messages
15. **Error Handling & Logging** - Add comprehensive error handling and structured logging

### Phase 5: Testing & Deployment
16. **Testing Suite** - Write ExUnit tests for Phoenix, Vitest tests for SvelteKit, and integration tests
17. **Environment Configuration** - Set up environment variables and secrets management
18. **Production Deployment Setup** - Configure deployment to Fly.io or Render with monitoring
19. **MVP Testing & Bug Fixes** - End-to-end testing, performance optimization, and security review
20. **Documentation & Deployment** - Update README, API docs, and create demo materials