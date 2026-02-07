# Scalable Real-Time Data Monitoring System

Production-grade full-stack system for streaming and visualizing high-volume sensor data with a clean, scalable architecture.

## Architecture
- **Client (React + Vite)**: Virtualized list rendering with memoized components and optimized hooks.
- **Server (Node.js + Express)**: Secure API, custom rate limiting, validation, async processing queue, and WebSocket streaming.
- **Database (MongoDB + Mongoose)**: Optimized schema with compound indexes for high write throughput and fast queries.

```
client/
  src/
    components/
    hooks/
    services/
    utils/
    pages/
server/
  src/
    controllers/
    routes/
    middlewares/
    services/
    models/
    config/
    utils/
```

## Performance Design
- **Virtualized UI**: `react-window` renders only visible rows to keep DOM light.
- **Buffered streaming**: Records are buffered in a ref and flushed per animation frame to avoid rendering spikes.
- **Memoization**: `React.memo`, `useMemo`, and `useCallback` reduce re-rendering.
- **Optimized state**: Records list is capped at 5,000 entries.
- **Auto-scroll**: Disabled when the user interacts to avoid layout thrash.

## Backend Highlights
- **Custom Sliding Window Rate Limiter**: Per-IP tracking, no third-party library.
- **Validator Middleware**: Schema-driven request validation.
- **Async Processing Queue**: Simulates heavy work without blocking requests.
- **WebSocket Streaming**: Pushes readings in real time.
- **Security**: Helmet, CORS, structured logging.

## MongoDB Performance Considerations
- Compound index on `(sensorId, timestamp)` for fast filtering.
- Lean queries and capped pagination for large datasets.
- Aggregation pipeline for summary stats.

## Setup

### Prerequisites
- Node.js 20+
- MongoDB 6+

### Environment

`server/.env.example`
```
PORT=4000
WS_PORT=4001
MONGODB_URI=mongodb://localhost:27017/rt-monitor
CORS_ORIGIN=http://localhost:5173
RATE_LIMIT_WINDOW_MS=10000
RATE_LIMIT_MAX=120
```

`client/.env.example`
```
VITE_API_URL=http://localhost:4000
VITE_WS_URL=ws://localhost:4001
```

### Install & Run

```bash
cd server
npm install
npm run dev
```

```bash
cd client
npm install
npm run dev
```

### Seed Data

```bash
cd server
npm run seed
```

### Generate Sample Data

```bash
cd server
npm run generate:sample
```

## Docker

```bash
docker build -t rt-monitor .
docker run -p 4000:4000 -p 4001:4001 --env-file server/.env rt-monitor
```

## API Endpoints
- `POST /api/sensors/ingest` - Ingest a new reading.
- `GET /api/sensors/readings?limit=100&offset=0` - Paginated readings.
- `GET /api/sensors/stats` - Aggregated stats.

## Bottlenecks Solved
- **Rendering 5K+ records**: Virtualized list + batched updates.
- **Streaming spikes**: Buffered updates + async queue.
- **High write volume**: Indexed schema and lean query patterns.
