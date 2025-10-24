# AI Sales Assistant Platform

A full-stack AI workflow platform for small business lead automation through WhatsApp, built with Elixir/Phoenix backend and SvelteKit frontend.

## 🚀 Features

- **Smart Lead Capture** - WhatsApp integration with AI intent detection
- **AI Appointment Scheduler** - Automated booking with availability checking
- **Automatic Follow-Ups** - AI-generated personalized follow-up messages
- **Real-time Dashboard** - Live conversation monitoring and analytics
- **Background Processing** - Reliable message queuing and retry logic

## 🧱 Tech Stack

### Backend
- **Elixir + Phoenix** - Robust, concurrent web framework
- **PostgreSQL** - Reliable data storage with Ecto ORM
- **Oban** - Background job processing
- **OpenAI GPT-4** - AI intent detection and response generation
- **WhatsApp Cloud API** - Messaging integration

### Frontend
- **SvelteKit** - Fast, modern web framework
- **TypeScript** - Type-safe development
- **TailwindCSS** - Utility-first styling
- **Phoenix Channels** - Real-time updates

## 🏃‍♂️ Quick Start

### Prerequisites
- Elixir 1.15+ and Phoenix 1.7+
- Node.js 18+ and npm
- PostgreSQL 14+

### Installation
1. **Clone and setup backend:**
   ```bash
   git clone <repo>
   cd chatAvocado2/backend
   mix deps.get
   mix ecto.setup
   ```

2. **Setup frontend:**
   ```bash
   cd ../frontend
   npm install
   ```

3. **Configure environment:**
   ```bash
   cp .env.example .env
   # Edit .env with your API keys
   ```

4. **Start development servers:**
   ```bash
   # Terminal 1: Backend
   cd backend && mix phx.server

   # Terminal 2: Frontend
   cd frontend && npm run dev
   ```

## 📋 Development Roadmap

See [.github/copilot-instructions.md](.github/copilot-instructions.md) for detailed development guide and MVP roadmap.

## 🔐 Environment Variables

Required environment variables:
- `DATABASE_URL` - PostgreSQL connection string
- `OPENAI_API_KEY` - OpenAI API key for GPT-4
- `WHATSAPP_ACCESS_TOKEN` - WhatsApp Business API token
- `WHATSAPP_PHONE_NUMBER_ID` - WhatsApp phone number ID

## 📊 Architecture

```
Customer → WhatsApp API → Phoenix API → AI Layer → Business Logic (DB)
                                                          ↓
                                              SvelteKit Dashboard
```

## 🧑‍💻 Author

**Daniel Obentey**  
Full-Stack Engineer | AI Integration Specialist

---

*"Building production-ready AI workflows that actually move the needle for small businesses."*