# Frontend — Task Manager

Web frontend built with Next.js, TypeScript, Tailwind CSS, and shadcn/ui.

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS + shadcn/ui
- **State**: TanStack Query (server state), React Context (auth)
- **Forms**: React Hook Form + Zod
- **HTTP**: Axios (with auto token refresh interceptor)
- **Notifications**: Sonner

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Environment

`.env.local` is pre-configured to point to the backend at `http://localhost:3000`. Change if needed:

```env
NEXT_PUBLIC_API_URL=http://localhost:3000
```

### 3. Start the dev server

```bash
npm run dev    # http://localhost:3001
```

Make sure the backend is running first.

## Pages

| Route | Description |
|-------|-------------|
| `/` | Redirects to dashboard |
| `/login` | Login page |
| `/register` | Registration page |
| `/dashboard` | Task management dashboard |

## Features

- Login and registration with client-side validation
- Access token stored in localStorage, refresh token via httpOnly cookie
- Automatic token refresh on 401 — user stays logged in transparently
- Task dashboard with search, status filter, and pagination
- Create / edit tasks in a modal dialog
- Delete tasks with a confirmation dialog
- Toggle task status from a dropdown menu
- Toast notifications for all actions
- Fully responsive layout

## Project Structure

```
src/
├── app/
│   ├── login/          # Login page
│   ├── register/       # Register page
│   ├── dashboard/      # Task dashboard + layout
│   └── layout.tsx      # Root layout (providers, toaster)
├── components/
│   ├── tasks/          # TaskCard, TaskFormModal, DeleteTaskDialog
│   ├── Navbar.tsx
│   ├── QueryProvider.tsx
│   └── ui/             # shadcn/ui components
├── contexts/
│   └── AuthContext.tsx
├── lib/
│   ├── api.ts          # Axios instance + interceptors
│   ├── authApi.ts      # Auth API calls
│   └── tasksApi.ts     # Tasks API calls
└── types/
    └── index.ts        # Shared TypeScript types
```
