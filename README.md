# Stock Price Tracker

A real-time stock price tracking application built with Node.js, React, Kafka, and Redis.

## Architecture

- **Frontend**: React application that displays real-time stock prices
- **API Server**: Express.js server that serves stock data from Redis
- **Consumer**: Kafka consumer that processes stock price messages and stores them in Redis
- **Simulator**: Kafka producer that simulates stock price changes
- **Redis**: Cache for storing stock price data
- **Kafka**: Message broker for streaming stock price updates

## Running with Docker

### Prerequisites

- Docker
- Docker Compose

### Quick Start

1. Clone the repository:
```bash
git clone <repository-url>
cd stock-price-tracker
```

2. Start all services:
```bash
docker-compose up --build
```

3. Access the application:
- Frontend: http://localhost
- API Server: http://localhost:3001

### Services

- **Frontend**: React app served by nginx on port 80
- **API Server**: Express.js API on port 3001
- **Consumer**: Kafka consumer (no external port)
- **Simulator**: Kafka producer (no external port)
- **Redis**: Cache on port 6379
- **Kafka**: Message broker on port 9092
- **Zookeeper**: Kafka dependency on port 2181

### Environment Variables

The following environment variables can be configured:

- `REDIS_HOST`: Redis server host (default: localhost)
- `REDIS_PORT`: Redis server port (default: 6379)
- `KAFKA_BROKER`: Kafka broker address (default: localhost:9092)
- `VITE_API_URL`: API server URL for frontend (default: http://localhost:3001)

### Production vs Development

**Production Environment:**
- Uses optimized Docker images with nginx for frontend
- Frontend served on port 80
- All services run in production mode
- No hot reloading or debugging

**Development Environment:**
- Uses development Dockerfiles with hot reloading
- Frontend served on port 5173 with Vite dev server
- Source code mounted as volumes for live editing
- Full debugging capabilities and source maps

### Development

To run in development mode with hot reloading and debugging capabilities:

```bash
# Run with development mode
docker-compose -f docker-compose.yml -f docker-compose.dev.yml up --build
```

**Development Features:**
- **Hot Reloading**: All services automatically restart when code changes
- **Volume Mounting**: Source code is mounted as volumes for live editing
- **Vite Dev Server**: Frontend runs on Vite dev server with HMR
- **Debugging**: Full source maps and development tools available

**Development Ports:**
- Frontend: http://localhost:5173 (Vite dev server)
- API Server: http://localhost:3001
- Redis: localhost:6379
- Kafka: localhost:9092

### Stopping Services

```bash
docker-compose down
```

To remove volumes as well:
```bash
docker-compose down -v
```

## Data Flow

1. **Simulator** generates fake stock prices and sends them to Kafka
2. **Consumer** reads stock prices from Kafka and stores them in Redis
3. **API Server** serves stock data from Redis via REST API
4. **Frontend** fetches stock data from the API and displays it in real-time

## Stock Symbols

The application tracks the following stock symbols:
- AAPL (Apple)
- GOOGL (Google)
- AMZN (Amazon) 