# FlyRank Backend

A minimal Express.js backend built for the FlyRank assignment. This server exposes two simple JSON endpoints — a welcome message and a health check — following clean, beginner-friendly Node.js practices.

## Project Description

This project is a lightweight REST API built with **Node.js** and **Express.js**. It demonstrates:

- A basic Express server setup
- Clean route handling with proper HTTP status codes
- JSON-only responses
- A simple, maintainable project structure

## Project Structure

```
flyrank-backend/
├── server.js       # Main application entry point
├── package.json    # Project metadata and dependencies
├── .gitignore      # Files/folders excluded from version control
└── README.md       # Project documentation
```

## Prerequisites

- [Node.js](https://nodejs.org/) (v14 or higher recommended)
- npm (comes bundled with Node.js)

## Installation

1. Clone or download this repository:
   ```bash
   git clone <your-repository-url>
   cd flyrank-backend
   ```

2. Install the dependencies:
   ```bash
   npm install
   ```

## Running the Server

Start the server with:

```bash
npm start
```

Or directly with Node:

```bash
node server.js
```

Once running, you should see:

```
Server is running on http://localhost:3000
```

The server listens on **port 3000** by default.

## API Endpoints

| Method | Endpoint  | Description                     | Status Code |
|--------|-----------|----------------------------------|--------------|
| GET    | `/`       | Returns a welcome message        | 200 OK       |
| GET    | `/health` | Returns the server health status | 200 OK       |

### `GET /`

**Response:**
```json
{
  "message": "Welcome to FlyRank Backend"
}
```

### `GET /health`

**Response:**
```json
{
  "status": "ok"
}
```

Any undefined route returns a `404` JSON error response.

## Example curl Commands

Test the welcome endpoint:

```bash
curl http://localhost:3000/
```

Test the health check endpoint:

```bash
curl http://localhost:3000/health
```

Example with verbose output (to see the HTTP status code):

```bash
curl -i http://localhost:3000/health
```

## License

This project is open source and available under the ISC License.

## Run

docker compose up -d

npm install

npm start

Storage migrated from SQLite to PostgreSQL.

Only the database layer changed.

Controllers and routes remained unchanged.

Persistence verified by restarting both app and database.

docker compose up
# FlyRank Backend

## Features

- Express.js
- PostgreSQL
- Docker
- Supabase Authentication
- JWT Protected Routes
- CRUD Tasks

## Installation

npm install

cp .env.example .env

npm start