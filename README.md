# CodeMaster OS 🚀

> Your personal **Developer Learning Operating System** — built to take you from JS beginner to job-ready Frontend Developer in 60 days.

Inspired by Notion + Roadmap.sh + LeetCode + Frontend Masters. Not just a course site — a full developer workflow OS.

---

## ✨ Features

| Module | Details |
|--------|---------|
| **JavaScript Hub** | 24 topics · Theory → Code → Interview Q&A → Quiz → Practice |
| **DSA Hub** | 19 topics · Complexity analysis · LeetCode links |
| **React Hub** | 25 topics · Hooks · Redux Toolkit · System Design |
| **60-Day Roadmap** | Calendar · Kanban Board · Timeline views |
| **Dashboard** | Streak · Skill radar · Weekly chart · Achievements |
| **Admin Panel** | Topic CRUD · File upload · Analytics · Quiz tracking |
| **Auth** | JWT login/register · Protected routes · Admin guard |

---

## 🗂 Project Structure

```
codemaster-os/
├── client/                        # React + Vite frontend
│   ├── src/
│   │   ├── app/
│   │   │   └── store.js           # Redux store
│   │   ├── features/
│   │   │   ├── auth/authSlice.js
│   │   │   ├── progress/progressSlice.js
│   │   │   ├── topics/topicsSlice.js
│   │   │   └── quiz/quizSlice.js
│   │   ├── pages/
│   │   │   ├── Dashboard/
│   │   │   ├── JSHub/
│   │   │   ├── DSAHub/
│   │   │   ├── ReactHub/
│   │   │   ├── Roadmap/           # Roadmap.jsx, Kanban.jsx, Timeline.jsx
│   │   │   ├── Admin/
│   │   │   └── Auth/              # Login.jsx, Register.jsx
│   │   ├── components/
│   │   │   ├── Layout/            # Layout.jsx, HubPage.jsx (reusable)
│   │   │   ├── Sidebar/
│   │   │   └── TopBar/
│   │   ├── routes/
│   │   │   ├── ProtectedRoute.jsx
│   │   │   └── AdminRoute.jsx
│   │   ├── hooks/index.js         # useDebounce, useFetch, useLocalStorage...
│   │   ├── utils/
│   │   │   ├── api.js             # Axios instance + JWT interceptors
│   │   │   └── helpers.js
│   │   ├── constants/data.js      # All topics, 60-day plan, quiz bank
│   │   └── styles/globals.css     # Design tokens + Tailwind components
│   ├── tailwind.config.js
│   └── vite.config.js
│
└── server/                        # Node.js + Express backend
    ├── index.js                   # App entry + middleware
    ├── config/db.js               # MongoDB connection
    ├── models/
    │   ├── User.js
    │   ├── Topic.js               # Rich topic schema (theory, quiz, code, etc.)
    │   ├── Progress.js            # Streaks, hub completion, study sessions
    │   └── QuizResult.js
    ├── routes/
    │   ├── auth.js
    │   ├── topics.js
    │   ├── progress.js
    │   ├── quiz.js
    │   ├── roadmap.js
    │   └── upload.js
    ├── middleware/auth.js          # protect + adminOnly + generateToken
    ├── utils/roadmapData.js        # 60-day plan data
    └── seed.js                    # Database seeder
```

---

## 🚀 Quick Start

### Prerequisites
- Node.js ≥ 18
- MongoDB (local) or MongoDB Atlas URI

### 1. Clone & Install

```bash
git clone https://github.com/you/codemaster-os.git
cd codemaster-os
npm run install:all
```

### 2. Configure Environment

```bash
cd server
cp .env.example .env
# Edit .env: set MONGO_URI and JWT_SECRET
```

### 3. Seed the Database

```bash
cd server
node seed.js
# Creates admin + demo user + sample topics
```

### 4. Run Development

```bash
# From root — starts both client (3000) and server (5000)
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

**Demo credentials:**
- Admin: `admin@codemaster.dev` / `admin123`
- User:  `rahul@example.com` / `password123`

---

## 🔑 API Reference

| Method | Route | Auth | Description |
|--------|-------|------|-------------|
| POST | `/api/auth/register` | — | Register new user |
| POST | `/api/auth/login` | — | Login → JWT token |
| GET | `/api/auth/me` | 🔒 | Get current user |
| GET | `/api/topics?hub=js` | 🔒 | List topics by hub |
| POST | `/api/topics` | 🔒 Admin | Create topic |
| PUT | `/api/topics/:id` | 🔒 Admin | Update topic |
| DELETE | `/api/topics/:id` | 🔒 Admin | Delete topic |
| GET | `/api/progress` | 🔒 | Get user progress |
| POST | `/api/progress/topic` | 🔒 | Mark topic done |
| POST | `/api/progress/session` | 🔒 | Log study session |
| POST | `/api/quiz/results` | 🔒 | Submit quiz result |
| GET | `/api/quiz/stats` | 🔒 | Quiz statistics |
| GET | `/api/roadmap` | 🔒 | Full 60-day plan |
| POST | `/api/upload` | 🔒 Admin | Upload files |

---

## 🛠 Tech Stack

**Frontend**
- React 18 + React Router v6
- Redux Toolkit + React Query
- Tailwind CSS + custom design tokens
- Recharts (dashboard charts)
- Framer Motion (animations)
- React Hot Toast

**Backend**
- Node.js + Express
- MongoDB + Mongoose
- JWT authentication (bcryptjs)
- Multer (file uploads)
- Helmet + express-rate-limit (security)
- Morgan (logging)

---

## 🎨 Design System

All design tokens are in `client/src/styles/globals.css`:

```css
--bg-primary:  #0a0d12   /* App background  */
--bg-secondary:#0f1318   /* Sidebar, topbar */
--bg-tertiary: #161b22   /* Cards           */
--accent:      #00d4ff   /* Cyan accent      */
--accent2:     #7c3aed   /* Purple accent    */
--js:          #f7df1e   /* JavaScript yellow*/
--dsa:         #a855f7   /* DSA purple       */
--react:       #61dafb   /* React cyan       */
```

---

## 📦 Deployment

**Client → Vercel**
```bash
cd client && npm run build
# Deploy dist/ to Vercel
```

**Server → Railway / Render**
```bash
# Set environment variables in dashboard
# MONGO_URI, JWT_SECRET, CLIENT_URL, NODE_ENV=production
```

---

## 🗺 Roadmap (Next Features)

- [ ] Real-time code execution (Judge0 API integration)
- [ ] AI hint system for practice problems
- [ ] Spaced repetition review scheduler
- [ ] LeetCode OAuth integration
- [ ] Video player with timestamp-linked notes
- [ ] Peer study rooms (WebSocket)
- [ ] Mobile app (React Native)

---

Built with ❤️ for the 60-day grind. **Let's get that job.**
