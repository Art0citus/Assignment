# Tournament Management API

A RESTful API built with **Node.js**, **Express.js**, **PostgreSQL**, and **Prisma ORM** for managing tournament registrations, player scores, leaderboards, and rankings.

This project demonstrates clean backend architecture using a layered design (Routes → Controllers → Services), request validation with Zod, centralized error handling, and relational database modeling with PostgreSQL.

---

## Tech Stack

- Node.js
- Express.js
- PostgreSQL
- Prisma ORM
- Zod
- Nodemon

---

## Project Structure

```
src/
├── config/          # Prisma configuration
├── controllers/     # Handles HTTP requests & responses
├── services/        # Business logic
├── routes/          # API routes
├── validators/      # Request validation (Zod)
├── middlewares/     # Validation & error middleware
├── errors/          # Custom error classes
├── constants/       # Shared constants
├── app.js
└── server.js

prisma/
├── migrations/
└── schema.prisma
```

---

## Features

- Create Players
- Create Tournaments
- Register Players
- Submit & Update Scores
- Tournament Leaderboard
- Player Rank
- Request Validation
- Global Error Handling
- PostgreSQL + Prisma ORM
- Modular Project Architecture

---

## Database Schema

### Player

| Field | Type |
|-------|------|
| id | Integer |
| name | String |
| email | String (Unique) |
| country | String |

---

### Tournament

| Field | Type |
|-------|------|
| id | Integer |
| name | String |
| maxPlayers | Integer |
| createdAt | DateTime |

---

### Registration

| Field | Type |
|-------|------|
| playerId | Integer |
| tournamentId | Integer |

Composite Primary Key:

```
(playerId, tournamentId)
```

---

### Score

| Field | Type |
|-------|------|
| playerId | Integer |
| tournamentId | Integer |
| score | Integer |

Composite Primary Key:

```
(playerId, tournamentId)
```

---

# Installation

Clone the repository

```bash
git clone <repository-url>
cd assignment
```

Install dependencies

```bash
npm install
```

---

## Environment Variables

Create a `.env` file in the project root.

```env
PORT=3000

DATABASE_URL="postgresql://postgres:password@localhost:5432/tournament_db"
```

---

## Database Setup

Generate Prisma Client

```bash
npm run db:generate
```

Run migrations

```bash
npm run db:migrate
```

(Optional) Open Prisma Studio

```bash
npm run db:studio
```

---

## Run the Server

Development

```bash
npm run dev
```

Production

```bash
npm start
```

---

# API Endpoints

## Player

### Create Player

```http
POST /players
```

Request

```json
{
    "name": "Ritik",
    "email": "ritik@gmail.com",
    "country": "India"
}
```

---

## Tournament

### Create Tournament

```http
POST /tournaments
```

Request

```json
{
    "name": "BGMI Championship",
    "maxPlayers": 100
}
```

---

## Registration

### Register Player

```http
POST /tournaments/:id/register
```

Request

```json
{
    "playerId": 1
}
```

---

## Score

### Submit / Update Score

```http
POST /tournaments/:id/score
```

Request

```json
{
    "playerId": 1,
    "score": 980
}
```

---

## Leaderboard

### Get Tournament Leaderboard

```http
GET /tournaments/:id/leaderboard
```

---

## Player Rank

### Get Player Rank

```http
GET /tournaments/:id/player/:playerId
```

---

# Validation Rules

### Player

- Name is required
- Email must be unique
- Country is required

### Tournament

- Name is required
- maxPlayers must be greater than 0

### Registration

- Tournament must exist
- Player must exist
- Duplicate registration is not allowed
- Tournament capacity cannot be exceeded

### Score

- Player must be registered
- Score must be greater than or equal to 0
- Re-submitting a score updates the previous score

---

# Error Handling

The API returns appropriate HTTP status codes.

| Status | Description |
|---------|-------------|
| 400 | Invalid Request |
| 404 | Resource Not Found |
| 409 | Conflict (Duplicate registration, Tournament full, Duplicate email) |
| 500 | Internal Server Error |

---

# Architecture

The project follows a layered architecture.

```
Client

↓

Routes

↓

Validation Middleware

↓

Controllers

↓

Services

↓

Prisma ORM

↓

PostgreSQL
```

Each layer has a single responsibility:

- **Routes** → API endpoint definitions
- **Controllers** → Handle HTTP requests and responses
- **Services** → Business logic
- **Prisma** → Database interaction
- **PostgreSQL** → Data persistence

---

# Future Improvements

- Authentication & Authorization (JWT)
- Pagination for leaderboard
- Database transactions for concurrent registrations
- Unit & Integration Tests
- Docker support
- API documentation using Swagger/OpenAPI

---

## Author

**Ritik Mishra**