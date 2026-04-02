# Task Manager

A full-stack task management application built with Node.js + Next.js.

## Project Structure

```
task-manager/
├── backend/    # Node.js + TypeScript + Express + Prisma REST API
└── frontend/   # Next.js + TypeScript + Tailwind + shadcn/ui
```

## Quick Start

### Prerequisites
- Node.js 18+
- MySQL database

### 1. Backend

```bash
cd backend
npm install
cp .env.example .env   # fill in your MySQL credentials and JWT secrets
npx prisma migrate dev --name init
npm run dev            # runs on http://localhost:3000
```

### 2. Frontend

```bash
cd frontend
npm install
# .env.local already points to http://localhost:3000
npm run dev            # runs on http://localhost:3001
```

Open [http://localhost:3001](http://localhost:3001) in your browser.

## Features

- User registration & login with JWT authentication
- Access token + refresh token with auto-refresh on expiry
- Create, view, edit, delete tasks
- Toggle task status (Pending → In Progress → Done)
- Search tasks by title, filter by status
- Paginated task list
- Fully responsive UI
