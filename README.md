# 🏘️ SocietyHub — Society Management Platform

> AI-powered, multi-tenant residential society management platform built with **Gemini AI**, **React + Vite**, **Node.js/Express**, and **JWT auth**.

Each society gets its own private workspace. One Society Owner registers and manages the society; residents join using a unique Society ID.

---

## 🚀 Quick Start

### 1. Install dependencies
```bash
cd backend && npm install
cd ../frontend && npm install
```

### 2. Configure environment

**Backend** (`backend/.env` — copy from `.env.example`):
```
PORT=5000
JWT_SECRET=any_random_string_here
GEMINI_API_KEY=your_gemini_api_key_here
```
Get a free Gemini key at [aistudio.google.com](https://aistudio.google.com). The app runs fully in demo mode without it.

**Frontend** (`frontend/.env` — copy from `.env.example`):
```
VITE_API_URL=http://localhost:5000/api
VITE_GEMINI_API_KEY=your_gemini_api_key_here
```

### 3. Run

```bash
# Terminal 1
cd backend
npm start

# Terminal 2
cd frontend
npm start
```

App opens at **http://localhost:3000**

---

## 🔑 Demo accounts (pre-seeded)

| Role | Email | Password | Society ID |
|---|---|---|---|
| Owner | rajesh@greenvalley.com | demo123 | GREENVALLEY-2845 |
| Resident | priya@demo.com | demo123 | GREENVALLEY-2845 |

Use the **"Use demo owner"** / **"Use demo resident"** buttons on the login page to autofill instantly.

---

## 📁 Project Structure

```
society-platform/
├── backend/
│   └── src/
│       ├── server.js              # Express entry point
│       ├── routes/
│       │   ├── auth.js            # Society + resident registration, login, JWT
│       │   ├── issues.js          # Complaints CRUD, AI classify, upvote, assign
│       │   ├── residents.js       # Owner: approve/suspend/remove residents
│       │   ├── notices.js         # Notice board
│       │   ├── services.js        # Service directory
│       │   ├── emergency.js       # Emergency contacts
│       │   ├── community.js       # Posts, likes, comments
│       │   └── stats.js           # Dashboard analytics + AI insights
│       └── utils/
│           ├── db.js              # In-memory data store (swap for Firebase/Postgres in prod)
│           ├── gemini.js          # Gemini AI: classify, duplicate detect, sentiment, draft response
│           └── auth.js            # JWT + bcrypt helpers
│
└── frontend/                       # Vite + React (no CRA — avoids ajv/webpack conflicts)
    └── src/
        ├── App.jsx                 # Routing
        ├── context/                 # Auth, Theme (dark/light), Data
        ├── components/
        │   ├── common/UI.jsx        # Design system: Card, Btn, Input, Avatar, etc.
        │   ├── landing/              # Landing page sections
        │   ├── layout/               # Sidebar, ProtectedRoute
        │   └── shared/                # IssueCard, Map, Notices, Services, Emergency, Community
        └── pages/
            ├── public/LandingPage.jsx
            ├── auth/                  # RegisterSociety, RegisterResident, Login
            ├── owner/                 # Dashboard, Complaints, Residents, Analytics...
            └── resident/              # Dashboard, Report, Leaderboard, Profile...
```

---

## ✨ Features Implemented

**Landing page** — Hero, stats, features, how-it-works, why-us, testimonials, pricing, FAQ, contact, footer. Dark/light mode, smooth scroll, glassmorphism.

**Auth & multi-tenancy** — Society registration with auto-generated Society ID (e.g. `GREENVALLEY-2845`), resident registration requiring Society ID verification, JWT-based login with owner/resident roles.

**Owner dashboard** — Overview cards, complaint trends (line chart), category breakdown (pie chart), monthly reports, recent complaints/announcements, residents table with approve/suspend/remove, analytics page with resolution-time tracking and top reporters.

**Resident dashboard** — My complaints, nearby complaints, announcements, leaderboard rank, achievements.

**Complaint system** — Photo/video upload, voice-to-text description (Web Speech API), anonymous reporting, Gemini AI classification (category, severity, department routing, urgency score, confidence), duplicate detection (geo + category proximity), sentiment analysis, AI-drafted owner responses, full status timeline (Open → Assigned → In progress → Resolved).

**Service directory** — Verified providers by profession, one-tap call/WhatsApp, owner can add/edit/remove.

**Notice board** — Owner publishes (water shutdown, maintenance, events, festivals), residents get instant in-app notification.

**Emergency section** — One-tap contacts (Police, Ambulance, Fire, Hospital, Security, Maintenance).

**Community** — Posts, likes, comments, post types (Update, Lost & Found, Buy & Sell, Suggestion, Volunteer).

**Gamification** — Points (report +10, verified +15, upvote +2, resolved +25), badges (Rookie → Local Hero → Civic Champion → Community Star → Legendary Hero), leaderboard, achievements.

**Live map** — Leaflet + OpenStreetMap, color-coded pins by status, filterable.

**UI/UX** — Dark/light theme toggle, glassmorphism cards, gradient accents, smooth animations, responsive sidebar (mobile drawer), premium typography (Space Grotesk + Inter).

---

## 🤖 Google Technologies Used

| Technology | Usage |
|---|---|
| **Gemini 1.5 Flash** | Image classification, duplicate detection, sentiment analysis, auto-drafted responses, predictive insights |
| **Google AI Studio** | Free API key + deployment target |

---

## ⚠️ Note on data persistence

This build uses an **in-memory store** (`backend/src/utils/db.js`) for fast, zero-config demoing — perfect for a hackathon. Data resets when the backend restarts. To persist data, swap the `db` object's methods for Firebase Firestore or PostgreSQL calls; the function signatures are already structured for an easy swap.

---

## 🚀 Why Vite instead of Create React App

The original CRA-based build hit an unresolvable `ajv`/`ajv-keywords` version conflict deep inside `react-scripts`' webpack config (a known, widely-reported CRA5 + Node 20+ issue). This version uses **Vite** instead — faster, zero config conflicts, ~10x quicker installs (146 packages vs 1300+), and is now the standard recommendation over CRA for new React projects.
