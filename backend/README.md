# Backend (Phoenix API)

This directory contains the Elixir/Phoenix backend API.

## Setup
```bash
mix deps.get
mix ecto.setup
mix phx.server
```

## Structure
- `lib/chat_avocado/` - Core business logic
- `lib/chat_avocado_web/` - Phoenix web layer
- `priv/repo/migrations/` - Database migrations
- `test/` - Test files

## API Endpoints
- `GET /api/conversations` - List conversations
- `POST /api/messages` - Send message
- `POST /api/webhooks/whatsapp` - WhatsApp webhook
- `GET /api/appointments` - List appointments

The Phoenix server will run on http://localhost:4000