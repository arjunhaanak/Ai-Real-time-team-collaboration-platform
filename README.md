# Real-Time Team Collaboration Platform

A production-level SaaS product combining real-time messaging (Slack-style) and task management (Trello-style).

## 🚀 Tech Stack
- **Frontend**: React, Tailwind CSS, Framer Motion, Axios, Socket.io-client, @hello-pangea/dnd
- **Backend**: Node.js, Express, Socket.io, JWT, bcrypt
- **Database**: PostgreSQL (pg)

## 🛠️ Getting Started

### 1. Prerequisites
- Node.js installed
- PostgreSQL database running locally or in the cloud

### 2. Database Setup
Create a database named `team_collab` and run the schema found in `server/models/schema.sql`.

```bash
psql -U postgres -d team_collab -f server/models/schema.sql
```

### 3. Environment Variables
Create a `.env` file in the `server` directory:
```env
PORT=5000
DB_USER=postgres
DB_HOST=localhost
DB_NAME=team_collab
DB_PASSWORD=your_password
DB_PORT=5432
JWT_SECRET=your_jwt_secret
```

### 4. Installation & Running

#### Start Backend
```bash
cd server
npm install
npm run dev
```

#### Start Frontend
```bash
cd client
npm install
npm run dev
```

## ✨ Core Features
- **Real-Time Chat**: Instant messaging with channels and typing indicators.
- **Kanban Board**: Drag-and-drop task management with priorities and due dates.
- **Authentication**: secure JWT-based login and signup.
- **Workspaces**: Collaborative environments for teams.
- **Premium UI**: Modern dark theme with glassmorphism and smooth animations.

## 🔒 Security
- JWT-based authentication
- Password hashing with bcrypt
- CORS protection
- Input validation
