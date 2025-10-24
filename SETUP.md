# ChatAvocado2 Setup Guide

## Prerequisites

### Install Elixir and Phoenix
1. Install Erlang and Elixir:
   - Download from: https://elixir-lang.org/install.html#windows
   - Or use Chocolatey: `choco install elixir`

2. Install Phoenix Framework:
   ```bash
   mix archive.install hex phx_new
   ```

3. Install PostgreSQL:
   - Download from: https://www.postgresql.org/download/windows/
   - Or use Chocolatey: `choco install postgresql`

### Verify Installation
```bash
elixir --version
mix phx.new --version
psql --version
node --version  # Already installed ✓
```

## Project Structure
```
chatAvocado2/
├── backend/          # Phoenix API
├── frontend/         # SvelteKit dashboard
├── .github/          # CI/CD and instructions
├── docker-compose.yml
├── README.md
└── SETUP.md
```

## Development Workflow

### Backend (Phoenix)
```bash
cd backend
mix deps.get
mix ecto.setup
mix phx.server
```

### Frontend (SvelteKit)
```bash
cd frontend
npm install
npm run dev
```

### Full Stack
```bash
# Terminal 1: Backend
cd backend && mix phx.server

# Terminal 2: Frontend  
cd frontend && npm run dev

# Terminal 3: PostgreSQL (if not running as service)
pg_ctl start
```

## Environment Variables
Copy `.env.example` to `.env` and configure:
- `DATABASE_URL`
- `OPENAI_API_KEY`
- `WHATSAPP_ACCESS_TOKEN`
- `WHATSAPP_PHONE_NUMBER_ID`