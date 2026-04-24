# ⚡ EPIC Workflow System

## Analog Layout Workflow Automation System

A full-stack MERN application designed to streamline analog IC layout workflow management by replacing spreadsheet-based tracking with a centralized workflow automation platform.

Built for the EPIC BUILD-A-THON hackathon.

---

# 🚀 Features

## 🔐 Authentication
- Google OAuth 2.0 login
- Session-based authentication
- Role-based access control

---

## 👨‍💼 Manager Features
- Create analog layout blocks
- Assign engineers
- Track workflow progress
- Review and approve blocks
- Dashboard analytics
- Workflow visualization

---

## 👨‍🔧 Engineer Features
- View assigned blocks
- Progress workflow stages
- Receive rejection feedback
- Track assigned workload

---

## 🔄 Workflow Pipeline

```text
Not Started
→ In Progress
→ DRC
→ LVS
→ Review
→ Completed
```

---

## 📊 Dashboard Analytics

- Total blocks
- Status breakdown
- Pending approvals
- Unassigned blocks
- Workflow visualization chart

---

# 🛠️ Tech Stack

## Frontend
- React.js
- Axios
- React Router
- Recharts

## Backend
- Node.js
- Express.js
- MongoDB
- Passport.js

## Authentication
- Google OAuth 2.0

---

# 📁 Project Structure

```text
client/
server/
```

---

# ⚙️ Setup Instructions

## 1. Clone Repository

```bash
git clone <repo-url>
```

---

## 2. Backend Setup

```bash
cd server
npm install
```

Create `.env`

```env
PORT=5000

MONGO_URI=YOUR_MONGO_URI

GOOGLE_CLIENT_ID=YOUR_CLIENT_ID

GOOGLE_CLIENT_SECRET=YOUR_CLIENT_SECRET

SESSION_SECRET=YOUR_SECRET
```

Run backend:

```bash
npm run dev
```

---

## 3. Frontend Setup

```bash
cd client
npm install
npm run dev
```

---

# 🔑 Google OAuth Setup

Authorized JavaScript Origin:

```text
http://localhost:5173
```

Authorized Redirect URI:

```text
http://localhost:5000/api/auth/callback
```

---

# 📸 Demo Highlights

- Role-based workflow management
- Kanban workflow tracking
- Engineer assignment system
- Approval lifecycle
- Real-time dashboard analytics

---

# 👥 Team

Built for EPIC BUILD-A-THON Hackathon.