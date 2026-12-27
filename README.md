# Krikbuzz Live

A live cricket match centre with real-time scoring, fan features, and AI-powered insights.

## Architecture

The project is an npm-workspace monorepo:

- `client/`: React, Vite, and TypeScript single-page application.
- `server/`: Node.js, Express, and TypeScript API and real-time server.
- MongoDB will persist users, matches, ball events, predictions, and chat messages.
- JWT authentication will protect fan and admin actions; authorization belongs in server middleware.
- The server-owned match simulator will produce sequenced ball events every three seconds. Persisted sequence numbers will support reconnect and missed-event replay.
- A WebSocket layer will publish match updates and fan chat. REST endpoints will provide initial state and non-streaming actions.
- Server-side services will own scoring, prediction evaluation, leaderboard calculation, moderation, and AI prompts. AI provider access will be isolated behind an adapter.
- Tests will cover API/auth rules, simulation and sequence replay, scoring, and key client behavior as those features are implemented.

The exact REST and WebSocket contracts were not present in the supplied statement or workspace. Route names, payloads, and event envelopes must be confirmed before those interfaces are implemented.

## Prerequisites

- Node.js 20 or later and npm.
- MongoDB running locally or a MongoDB connection URI.

## Install and run

Run these commands from the project root in PowerShell:

1. `npm install` — installs dependencies for both workspaces and creates the lockfile.
2. `Copy-Item server\.env.example server\.env` — creates the local backend configuration file. Set `MONGODB_URI` to a running MongoDB instance; set a private `JWT_SECRET` before enabling authentication.
3. In one terminal, run `npm run dev --workspace @krikbuzz/server` — starts the Express API.
4. In a second terminal, run `npm run dev --workspace @krikbuzz/client` — starts the Vite development server.

The backend liveness check is available at `http://localhost:4000/health`. Database readiness is reported at `http://localhost:4000/health/ready` and returns HTTP 503 until MongoDB is connected. Vite serves the client at the URL printed in its terminal (normally `http://localhost:5173`).

Build both workspaces with `npm run build`. Run the backend schema tests with `npm run test --workspace @krikbuzz/server`.

## Current phase

Phases 1 and 2 establish the client/server structure, local development setup, MongoDB schemas, and database readiness reporting. Match API contracts, authentication, WebSockets, simulation, AI, and product UI are not implemented yet.
