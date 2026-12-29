# Bloom 22 🌸

A personal AI life companion: plan your day, follow your goals and habits, keep a journal and chat with Bloom in Tunisian Derja or French.

> Work in progress. The interface is in French, with a touch of Derja.

## Features

- **Accounts:** registration, login and logout; change your name or password, or delete your account.
- **Dashboard:** today's tasks, a calendar, a weekly comparison chart and a plant that grows as you complete tasks and habits.
- **Planner and goals:** dated tasks, plus personal and professional goals with progress tracking.
- **Habits and journal:** a 7-day habit tracker and journal entries with a mood rating.
- **Analytics:** completed tasks, habits and mood over the last 7 days.
- **AI companion:** chat history and memories that you add and delete yourself.
- Light and dark themes, responsive layout.

## Tech stack

| Part | Tools |
|------|-------|
| Frontend | React, Vite, Tailwind CSS v4, React Router, Axios, Recharts, Lucide |
| Backend | Node.js, Express, Zod |
| Database | PostgreSQL, Prisma 7 |
| Security | bcrypt, JWT in an httpOnly cookie, Helmet, CORS, rate limiting |
| AI | Groq API, called only from the backend |

## Getting started

You need Node.js 22, PostgreSQL 17 and a [Groq API key](https://console.groq.com/keys).

```bash
git clone https://github.com/dou2004/bloom-22.git
cd bloom-22/server
npm install
```

Create `server/.env`:

```env
PORT=5000
CLIENT_URL=http://localhost:5173
DATABASE_URL="postgresql://postgres:YOUR_PASSWORD@localhost:5432/bloom-22?schema=public"
JWT_SECRET=a_long_random_string
GROQ_API_KEY=your_groq_key
GROQ_MODEL=openai/gpt-oss-120b
```

Create the database and start the API:

```bash
npx prisma migrate dev
npx prisma generate
npm run dev
```

In a second terminal, from the project root:

```bash
cd client
npm install
npm run dev
```

Open http://localhost:5173.

## Project structure

```text
client/src/        components, pages, authentication and data helpers
server/prisma/     database schema and migrations
server/src/        config, middleware, utils and one folder per module
```

## Privacy

When you chat, your first name, goal titles, saved memories, recent messages and new message are sent to Groq. Journal entries are not sent.

## Roadmap

- Automated tests with Vitest and Supertest
- Invalidate other sessions after a password change
- Deployment and screenshots

## Author

Dhouha, software engineering student at the Faculté des Sciences de Gabès.
[GitHub](https://github.com/dou2004)
