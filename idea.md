# AI Sales Assistant for Small Businesses

## 🚀 Overview

This project is a **full-stack AI workflow platform** designed to help small businesses automate lead engagement, appointment booking, and follow-ups — directly through WhatsApp.

It’s built to **showcase real-world AI integration, backend logic in Elixir/Phoenix, and a fast SvelteKit frontend** — exactly the kind of product ChatAvocado is building.

The goal: a demo-ready system that proves you can ship production-grade software, integrate AI intelligently, and build features that *move the needle* for SMBs.

---

## 🎯 Core Features

### 1. **Smart Lead Capture**
- Business owners can connect their WhatsApp number or use a web chat widget.
- When a customer sends a message (e.g. *“I want to book a repair”*), the system detects intent via OpenAI and routes it.
- AI extracts relevant info (name, service, time, etc.) using structured outputs.

### 2. **AI Appointment Scheduler**
- AI proposes available times based on business schedule (stored in DB).
- Customer confirms → booking is created in the backend via Phoenix API.
- Sends WhatsApp confirmation and calendar invite.

### 3. **Automatic Follow-Ups**
- Every evening, the system checks for pending or inactive leads.
- Uses an AI-generated follow-up message that sounds natural but personalized.
- Sends via WhatsApp API with rate limiting and opt-out control.

### 4. **Business Dashboard (SvelteKit Frontend)**
- Real-time view of conversations, leads, and bookings.
- Create/edit schedule, view analytics (conversion rate, response time).
- Includes live message preview of AI responses before they’re sent.

### 5. **Admin + Monitoring**
- Admin panel for managing businesses and tokens.
- Background job queue (Oban) for follow-ups and message retries.
- Simple metrics dashboard: message count, response success, AI cost tracking.

---

## 🧱 Tech Stack

### Backend
- **Language:** Elixir + Phoenix Framework  
- **Database:** PostgreSQL (via Ecto ORM)  
- **Job Queue:** Oban  
- **Deployment:** Fly.io or Render  
- **Integrations:** OpenAI API, WhatsApp Cloud API  

### Frontend
- **Framework:** SvelteKit  
- **Language:** TypeScript  
- **Styling:** TailwindCSS  
- **State Management:** Svelte writable stores  
- **Realtime:** Phoenix Channels or WebSockets for live chat updates  

### AI Layer
- **LLM:** OpenAI GPT-4 (function calling for structured actions)
- **Prompt Orchestration:** Context building for each business + chat memory
- **Guardrails:** Type validation, fallback responses, and logging

---

## 🔐 Security & Reliability
- All API keys and secrets stored via environment variables.
- Rate limiting per business to avoid abuse.
- Messages sanitized to prevent prompt injection.
- HTTPS enforced in production.

---

## 🧩 Architecture Diagram (Conceptual)

Customer → WhatsApp API → Phoenix API → AI Layer → Business Logic (DB)
↓
SvelteKit Dashboard

yaml
Copy code

---

## 🧠 Learning Outcomes

By building this project, I demonstrate:

- ✅ Full-stack engineering (Elixir/Phoenix + SvelteKit + TypeScript)
- ✅ Designing scalable APIs and background systems
- ✅ Integrating AI workflows that *do work*, not just chat
- ✅ Building production-ready features with monitoring and observability
- ✅ Understanding of small business needs and user workflows
- ✅ Speed, ownership, and product-first mindset

---

## 💡 Potential Extensions

- Multi-agent orchestration (AI scheduler + AI support rep)
- Webhook integration for CRMs (HubSpot, Notion, etc.)
- Voice note understanding via Whisper API
- Analytics dashboard with real-time event streams

---

## 🧭 Next Steps
1. Scaffold Phoenix + SvelteKit monorepo.
2. Build core APIs for messages and bookings.
3. Integrate OpenAI for intent detection + function calls.
4. Build real-time SvelteKit dashboard.
5. Deploy on Fly.io or Render with monitoring.

---

## 🧑‍💻 Author
**Daniel Obentey**  
Builder | Problem Solver | AI + Full-Stack Engineer  
_"Let’s keep growing together, one imperfect day at a time."_

