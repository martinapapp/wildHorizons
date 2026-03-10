# Wild Horizons 🌍

![Node.js](https://img.shields.io/badge/Node.js-v18+-339933?logo=node.js&logoColor=white)
![License](https://img.shields.io/badge/license-MIT-blue)
![Status](https://img.shields.io/badge/status-active-brightgreen)

A dataset and REST API of the planet's most fascinating and unusual destinations.
*[link here](https://wild-horizons-f7q3.onrender.com/api)*

## Index

- [About](#about)
- [Usage](#usage)
- [Development](#development)
- [Contribution](#contribution)
- [License](#license)

---

## About

Wild Horizons serves a curated collection of extraordinary places around the world via a simple REST API. The main goal was to learn how to:

- Build an HTTP server using Node's built-in `node:http` module — no frameworks
- Design a REST API that supports both **path parameters** (`/api/continent/Asia`) and **query parameters** (`/api?country=Norway&is_open_to_public=true`)
- Separate concerns into focused utility modules (`sendJSONResponse`, `getDataByQueryParams`, `getDataByPathParams`)
- Simulate async database access using an in-memory data store
- Handle JSON responses and CORS headers manually

---

## Usage

### Installation

1. Make sure you have **Node.js v18 or higher** installed.
2. Clone or download this repository.
3. Install dependencies (none required — the project uses only Node built-ins):
   ```
   npm install
   ```
4. Start the server:
   ```
   npm start
   ```
5. The API will be available at `http://localhost:8000`.

### Endpoints

| Method | Route | Description |
| ------ | ----- | ----------- |
| GET | `/api` | Returns all destinations — supports optional query filters |
| GET | `/api/continent/:name` | Filter destinations by continent name |
| GET | `/api/country/:name` | Filter destinations by country name |

### Query Parameters (for `/api`)

| Param | Type | Example |
| ----- | ---- | ------- |
| `continent` | string | `?continent=Asia` |
| `country` | string | `?country=Norway` |
| `is_open_to_public` | boolean | `?is_open_to_public=false` |

Parameters can be combined freely: `/api?continent=Asia&is_open_to_public=true`

---

## Development

### Pre-Requisites

- Node.js v18 or higher
- A text editor
- A REST client for testing or Browser's Network tool

### File Structure

| No | File Name | What it does |
| -- | --------- | ------------ |
| 1 | `server.js` | Entry point — creates the HTTP server and routes incoming requests |
| 2 | `data/data.js` | In-memory dataset of destinations |
| 3 | `database/db.js` | Async wrapper around the data, simulating a real DB call |
| 4 | `utils/sendJSONResponse.js` | Sets headers, status code, and writes a JSON response |
| 5 | `utils/getDataByQueryParams.js` | Filters destinations by one or more URL query parameters |
| 6 | `utils/getDataByPathParams.js` | Filters destinations by a single path parameter key/value |

### Build

The server starts with `node server.js`. On each request it reads the full dataset from the in-memory store, parses the URL to determine the route, applies the relevant filter utility, and returns a JSON response. CORS headers are set on every response to allow access from any origin.

---

## Contribution

1. Found a bug? Open an issue and I'll try to fix it.
2. Advice? If you have ideas for new destinations or additional filter options, let me know!

---

## License

Feel free to use this for your own practice! **MIT** License.