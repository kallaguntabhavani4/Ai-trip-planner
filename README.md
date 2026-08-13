# ✈️ AERO-TRIP AI 2.0 — Advanced Full-Stack AI Trip Planner

An **Advanced AI-Powered Personalized Trip Planning & Dynamic Itinerary Optimization System** built with React, Node.js Express API, Anthropic Claude AI, Open-Meteo Weather REST API, and persistent database storage.

---

## 🌟 Key Features

- 🎟️ **Boarding Pass Ticket UI**: Airline ticket visual theme with flight codes, barcode visuals, and morning/afternoon/evening timeline cards.
- 🔐 **Secure Backend API Architecture**: Zero API keys exposed on client browsers. AI queries handled strictly via Node.js Express server.
- 🌦️ **Weather-Aware Planning**: Live weather integration via Open-Meteo API adapting outdoor/indoor activities based on rain/temperature alerts.
- 📍 **Geographic Route Optimization**: Activity clustering by physical proximity to minimize transit time and expenses.
- 💰 **Smart Expenditure Engine**: Itemized 5-category budget breakdown with automatic cost-reduction recommendations if over budget.
- 🔄 **Dynamic Replanning**: On-the-fly itinerary recalculation when budget, days, or interests change.
- 💬 **Context-Aware AI Travel Assistant**: Slide-out chatbot answering packing lists, cheap dining spots, photography spots, and timing feasibility.
- 💾 **Persistent Database**: Saved trips library with CRUD (Create, Read, Delete) operations.
- 📱 **Mobile-First Responsive Layout**: Smooth UI tested across 320px to 1440px+ viewports.

---

## 🏗️ Architecture

```text
React Frontend (Vite) ──> Node.js Express API Server ──> Anthropic Claude AI
                                                     ├──> Open-Meteo Weather API
                                                     └──> Persistent DB (trips.json)
```

---

## 🚀 Quick Start & Installation

### 1. Clone the repository
```bash
git clone <repository-url>
cd ai-trip-planner
```

### 2. Install dependencies
```bash
npm install
```

### 3. Configure Environment Variables
Create a `server/.env` file:
```env
PORT=5000
ANTHROPIC_API_KEY=your_anthropic_api_key_here
```

### 4. Run the project
Start Backend Server:
```bash
npm run server
```

Start Frontend Dev Server (in a second terminal):
```bash
npm run dev
```

Open browser at `http://localhost:3000` or `http://localhost:5000`.

---

## 📡 API Endpoints

- `GET /api/health` — Health check & AI engine status
- `POST /api/trips/generate` — Generate day-wise itinerary & budget breakdown
- `POST /api/trips/chat` — Contextual AI Travel Assistant chat
- `POST /api/trips/replan` — Dynamic trip replanning endpoint
- `GET /api/trips` — Fetch saved trips from database
- `POST /api/trips/save` — Save trip to database
- `DELETE /api/trips/:id` — Delete trip from database

---

## 📄 License
MIT License. Built for Hackathon & College Demonstration.
