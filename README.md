# LAYRITHM
### Analog Layout Workflow Intelligence Platform

<p align="center">
    <img src="README_ASSETS/logo.png" width="160" />
</p>

<p align="center">
  Real-Time Workflow Orchestration & Engineering Traceability Platform
  <br/>
  Built for Semiconductor Analog Layout Teams
</p>

---

# Team Information

| Field | Details |
|---|---|
| Team Name | Yantra Minds |
| Team Lead | Jeyaguru J |
| Team Members | Dhivyapraban R K, Kishore S |
| Institution | Chennai Institute of Technology |

---

# Problem Statement

Traditional analog layout workflows in semiconductor engineering are often manually tracked, fragmented across teams, and lack real-time visibility into workflow progression, engineer activity, approval governance, and verification stages such as DRC and LVS.

Engineering managers face challenges in:
- Monitoring engineer workloads
- Tracking workflow progression
- Auditing workflow activities
- Managing approvals and rework cycles
- Maintaining operational traceability

## Solution

LAYRITHM is a real-time workflow orchestration and engineering intelligence platform specifically designed for semiconductor analog layout teams.

The platform enables:
- Real-time workflow tracking
- Engineer workload monitoring
- Approval and rejection governance
- Activity timeline visualization
- Block-level audit traceability
- Semiconductor workflow stage management
- Live operational analytics

---

# Key Features

## Core Features

- Google OAuth 2.0 Authentication
- Role-Based Access Control
- Workflow Block Creation
- Engineer Assignment System
- Workflow Progress Tracking
- Approval & Rejection System
- Audit Trail Management
- Realtime Workflow Synchronization

---

## Advanced Features

### Real-Time Socket.IO Updates
- Instant workflow synchronization across all dashboards
- Live block movement updates
- Realtime activity propagation

### Engineer Intelligence System
- Engineer-specific dashboards
- Capacity utilization tracking
- Workload visualization
- Assignment monitoring

### Workflow Timeline Tracking
- Engineer activity history timeline
- Block-level audit timeline
- Stage movement tracking
- Timestamp-based traceability

### Semiconductor Workflow Pipeline
Supports domain-specific workflow stages:
- Not Started
- In Progress
- DRC
- LVS
- Review
- Completed

### Operational Analytics
- Workflow distribution visualization
- Completion efficiency metrics
- Approval load analytics
- Live monitoring dashboards

### Approval Governance
- Approval workflows
- Rejection workflows
- Rework loops
- Reviewer comments
- Audit logging

---

# Application Flow

## 1. Authentication
Users securely log in using Google OAuth 2.0 authentication.

## 2. Manager Dashboard
Managers can:
- Create workflow blocks
- Monitor analytics
- Assign engineers
- Review approvals
- Track workloads
- Access audit trails

## 3. Workflow Block Creation
Managers define:
- Block name
- Complexity
- Technology node
- Estimated effort
- Workflow metadata

## 4. Engineer Assignment
Workflow blocks are assigned dynamically to available engineers based on workload and capacity.

## 5. Workflow Progression
Engineers move blocks through semiconductor workflow stages:

```text
Not Started
→ In Progress
→ DRC
→ LVS
→ Review
→ Completed
```

## 6. Approval & Rejection
Managers review completed blocks and:
- Approve workflows
- Reject workflows
- Add review comments
- Trigger rework cycles

## 7. Realtime Synchronization
All workflow changes instantly propagate across dashboards using Socket.IO.

## 8. Audit & Timeline Tracking
The system permanently stores:
- Engineer activity history
- Block activity timeline
- Workflow stage transitions
- Approval actions
- Rejection events

---

# System Architecture

## Frontend
- React v18
- Vite
- TailwindCSS
- Axios
- Recharts

## Backend
- Node.js v20
- Express.js
- Socket.IO
- Mongoose

## Database
- MongoDB Atlas

## Authentication
- Google OAuth 2.0
- JWT Authentication

## Realtime Communication
- Socket.IO Event Broadcasting

---

# Tech Stack

| Category | Technologies |
|---|---|
| Frontend | React v18, Vite, TailwindCSS |
| Backend | Node.js v20, Express.js |
| Database | MongoDB Atlas |
| Authentication | Google OAuth 2.0, JWT |
| Realtime | Socket.IO |
| Charts & Analytics | Recharts |
| API Communication | Axios |
| Styling | TailwindCSS |
| State Handling | React Hooks |
| ODM | Mongoose |

---

# Mandatory Modules Implemented

## 1. Authentication Module
- Google OAuth login
- JWT-based session management
- Protected routes

## 2. Workflow Management Module
- Workflow board
- Stage management
- Block progression

## 3. Engineer Assignment Module
- Engineer allocation
- Capacity tracking
- Workload balancing

## 4. Approval System Module
- Approval workflows
- Rejection workflows
- Reviewer comments

## 5. Analytics Module
- Workflow analytics
- System health metrics
- Workload visualization

## 6. Audit Trail Module
- Activity logging
- Workflow history
- Timeline tracking

---

# Additional Features & Add-ons

- Real-Time Socket.IO Synchronization
- Engineer Activity Timelines
- Block-Level Timeline Tracking
- Live Workflow Monitoring
- Semiconductor-Specific Workflow Pipeline
- Realtime Audit Propagation
- Approval Governance
- Operational Intelligence Dashboard
- Workload Capacity Visualization
- Timeline-Based Workflow Reconstruction
- Rejection/Rework Loops

---

# UI Screenshots

## Login Page

![Login Page](README_ASSETS/login_page.png)

---

## Manager Dashboard

![Manager Dashboard](README_ASSETS/manager_dashboard.png)

---

## Workflow Analytics

![Workflow Analytics](README_ASSETS/workflow_analytics.png)

---

## Engineer Workload Visualization

![Engineer Workload Visualization](README_ASSETS/engineer_workload_visualization.png)

---

## Workflow Audit Trail

![Workflow Audit Trail](README_ASSETS/workflow_audit_trail.png)

---

## Workflow Block Creation

![Workflow Block Creation](README_ASSETS/workflow_block_creation.png)

---

## Blocks Visualization

![Blocks Visualization](README_ASSETS/blocks_visualization.png)

---

## Workflow Board

![Workflow Board](README_ASSETS/workflow_board.png)

---

## Engineer Dashboard

![Engineer Dashboard](README_ASSETS/engineer_dashboard.png)

---

## Engineers Team Members

![Engineers Team Members](README_ASSETS/engineers_team_members.png)

---

## Engineer Activity Timeline

![Engineer Activity Timeline](README_ASSETS/engineer_activity_timeline.png)

---

## Block Activity Timeline

![Block Activity Timeline](README_ASSETS/block_activity_timeline.png)

---

# Folder Structure

```text
LAYRITHM/
│
├── client/
│   ├── src/
│   ├── public/
│   ├── package.json
│
├── server/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   ├── socket.js
│   ├── server.js
│   ├── package.json
│
├── README_ASSETS/
├── README.md
└── .env.example
```

---

# Environment Variables

## Server Environment Variables

Create:
```text
server/.env
```

Using:

```env
PORT=
MONGO_URI=
GOOGLE_CLIENT_ID=
GOOGLE_CLIENT_SECRET=
SESSION_SECRET=
```

---

# Setup Instructions

## 1. Clone Repository

```bash
git clone <YOUR_REPOSITORY_URL>
```

---

## 2. Configure Environment Variables

Create the required environment files:

```text
server/.env
```

Use the values provided in:

```text
.env.example
```

---

## 3. Install Dependencies

From the root directory:

```bash
npm install
```

This automatically installs:
- Root dependencies
- Backend dependencies
- Frontend dependencies

---

## 4. Start Application

From the root directory:

```bash
npm start
```

This simultaneously starts:
- Backend Server
- Frontend Client
- Socket.IO Real-Time Engine

---

## 5. Open Application

Frontend:

```text
http://localhost:5173
```

Backend:

```text
http://localhost:5000
```

---

# Realtime Workflow Engine

LAYRITHM uses Socket.IO to deliver realtime synchronization across all dashboards.

Realtime events include:
- Workflow stage updates
- Approval actions
- Rejection events
- Activity timeline updates
- Audit trail propagation
- Dashboard refresh synchronization

---

# Workflow Traceability System

The platform maintains complete operational traceability through:

## Engineer Timeline Tracking
Tracks:
- Stage updates
- Workflow actions
- Assigned blocks
- Approval history

## Block Timeline Tracking
Tracks:
- Workflow progression
- Rejections
- Review comments
- Status changes
- Engineer actions

This enables complete workflow reconstruction and auditability.

---

# Semiconductor Workflow Intelligence

LAYRITHM is specifically designed for semiconductor analog layout workflows.

The platform models industry-relevant verification stages such as:
- DRC (Design Rule Check)
- LVS (Layout Versus Schematic)
- Review & Approval Pipelines

This provides realistic workflow orchestration for analog layout engineering environments.

---

# Known Limitations

- Drag-and-drop workflow movement is not implemented yet
- Mobile responsiveness can be further optimized
- Notification system is currently Socket.IO based only
- Multi-project workspace support is under development

---

# Future Enhancements

- AI-based engineer workload balancing
- Predictive workflow completion analytics
- Intelligent approval recommendations
- Slack/MS Teams integrations
- Workflow automation rules engine
- Advanced reporting dashboards

---

# Conclusion

LAYRITHM transforms traditional semiconductor workflow management into a realtime, traceable, intelligent orchestration platform.

By combining:
- workflow intelligence,
- realtime synchronization,
- engineer analytics,
- operational traceability,
- and approval governance,

the platform delivers a modern engineering workflow ecosystem built specifically for analog layout teams.

---

# EPIC Build-A-Thon 2026

Built with innovation, realtime intelligence, and workflow traceability.
