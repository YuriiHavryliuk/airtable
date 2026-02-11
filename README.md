# Airtable-Style DataGrid Test App

## Setup Instructions
1. Clone the repo.
2. Copy `backend/.env.example` to `backend/.env` and `frontend/.env.example` to `frontend/.env`.
3. Run `docker-compose up --build`.
4. Open http://localhost:3000.
5. For dev: In backend/frontend folders, run `npm install` and `npm start`.

## Architectural Overview
- **Frontend**: React (Vite) + custom virtualized DataGrid built with @tanstack/react-table and @tanstack/react-virtual. Editable cells support text, number, and select types. Fetches data in pages using infinite scrolling or optional pagination. Socket.io is used for realtime updates, and optimistic updates are applied locally before server confirmation.
- **Backend**: NestJS + TypeORM (Postgres). Generates 50k mock rows on start. Socket.io with Redis adapter for multi-node sync.
- **Database**: Postgres – `grid_rows` table with jsonb data.
- **Realtime**: Edits broadcast via WebSockets/Redis pub/sub.
- **Docker**: Starts Postgres, Redis, backend (port 4000), frontend (port 3000).

## Known Limitations/Trade-offs
- Single fetch for data (virtualization handles large sets).
- Hardcoded columns/options.
- No auth – global edits.
- Redis added for multi-node sync (scalable).
