# Backend — Task Manager API

REST API built with Node.js, TypeScript, Express, Prisma, and MySQL.

## Tech Stack

- **Runtime**: Node.js
- **Language**: TypeScript
- **Framework**: Express
- **ORM**: Prisma
- **Database**: MySQL
- **Auth**: JWT (access + refresh tokens), bcrypt

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment

Copy `.env.example` to `.env` and fill in your values:

```bash
cp .env.example .env
```

```env
DATABASE_URL="mysql://USER:PASSWORD@localhost:3306/task_management"
ACCESS_TOKEN_SECRET="your-secret"
REFRESH_TOKEN_SECRET="your-other-secret"
ACCESS_TOKEN_EXPIRES_IN="15m"
REFRESH_TOKEN_EXPIRES_IN="7d"
PORT=3000
CORS_ORIGIN="http://localhost:3001"
```

### 3. Run database migrations

```bash
npx prisma migrate dev --name init
```

### 4. Start the server

```bash
npm run dev       # development with hot reload
npm run build     # compile TypeScript
npm start         # run compiled output
```

## API Endpoints

### Auth

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/auth/register` | Register a new user |
| POST | `/auth/login` | Login |
| POST | `/auth/refresh` | Refresh access token |
| POST | `/auth/logout` | Logout (revokes refresh token) |

### Tasks (all require `Authorization: Bearer <token>`)

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/tasks` | Get tasks (supports `page`, `limit`, `status`, `search`) |
| POST | `/tasks` | Create a task |
| GET | `/tasks/:id` | Get a single task |
| PATCH | `/tasks/:id` | Update a task |
| DELETE | `/tasks/:id` | Delete a task |
| PATCH | `/tasks/:id/toggle` | Cycle task status |

### Task Status Values

`PENDING` → `IN_PROGRESS` → `DONE` → `PENDING`

## Project Structure

```
src/
├── config/         # Environment variable validation
├── lib/            # Prisma client
├── middleware/     # Auth, validation, error handling
├── modules/
│   ├── auth/       # Register, login, refresh, logout
│   └── tasks/      # Task CRUD
├── types/          # Express augmentation
├── utils/          # AppError class
├── app.ts          # Express setup
└── index.ts        # Entry point
```
