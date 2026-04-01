# MERN CRUD App

A full-stack CRUD project using:

- React + TypeScript
- Node.js + Express
- MongoDB + Mongoose

The sample app manages `tasks` with create, read, update, and delete operations.

## Project structure

```text
Playground/
  client/   -> React + TypeScript frontend
  server/   -> Express + TypeScript backend
```

## Setup

1. Install dependencies from the project root:

```bash
npm install
```

2. Create the backend environment file:

```bash
copy server\.env.example server\.env
```

3. Make sure MongoDB is running locally, or replace `MONGODB_URI` with your MongoDB connection string.
4. Keep `CLIENT_ORIGIN=http://localhost:5173` for local development.

## Run the app

Start the backend:

```bash
npm run dev:server
```

Start the frontend in another terminal:

```bash
npm run dev:client
```

## Deployment

This repo includes [render.yaml](/C:/Users/hp/OneDrive/Documents/Playground/render.yaml) for deploying:

- `mern-crud-web` as the React frontend
- `mern-crud-api` as the Express backend

Before deploying, set `MONGODB_URI` in Render to your hosted MongoDB connection string.

## API endpoints

- `GET /api/tasks` -> fetch all tasks
- `GET /api/tasks/:id` -> fetch one task
- `POST /api/tasks` -> create a task
- `PUT /api/tasks/:id` -> update a task
- `DELETE /api/tasks/:id` -> delete a task

## Sample request body

```json
{
  "title": "Build CRUD app",
  "description": "Create frontend and backend with TypeScript",
  "status": "InProgress"
}
```
