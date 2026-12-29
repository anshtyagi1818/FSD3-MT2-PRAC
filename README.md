# Campus Lost and Found Portal

A full-stack MERN application for reporting, browsing, updating, and deleting campus lost and found items.

## Repository Structure

- `frontend/` - React + Vite application
- `backend/` - Node.js, Express.js, and Mongoose API

## Prerequisites

- Node.js 18 or newer
- MongoDB running locally or a MongoDB Atlas connection

## Setup

### 1. Backend

```bash
cd backend
npm install
cp .env.example .env
npm run dev
```

Update `MONGODB_URI` in `backend/.env` if needed. The default database is `CampusLostFoundDB`.

### 2. Frontend

In a second terminal:

```bash
cd frontend
npm install
npm run dev
```

Open `http://localhost:5173`.

### 3. Production API URL

Copy `frontend/.env.example` to `frontend/.env` and set:

```env
VITE_API_URL=https://your-backend-url
```

## API Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/items` | Create an item report |
| GET | `/api/items` | Get all reports with optional search/type/category filters |
| GET | `/api/items/:id` | Get one report |
| PUT | `/api/items/:id` | Update report details or status |
| DELETE | `/api/items/:id` | Delete a report |
| GET | `/api/dashboard` | Get dashboard totals |

## Render Deployment

- Deploy the backend as a Web Service. Set `MONGODB_URI`, `PORT`, and `FRONTEND_URL`.
- Deploy the frontend as a Static Site. Set the build command to `npm run build`, publish directory to `dist`, and set `VITE_API_URL` to the backend URL.
- Add the frontend URL to backend `FRONTEND_URL`.
