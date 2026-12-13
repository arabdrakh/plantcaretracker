# plantcaretracker

## Name: Aruzhan Abdrakharmanova
## Group: IT-2501


A simple web application for managing houseplants, built with **Node.js** using only built-in Node.js modules.

## Features

- View all plants stored in a JSON file.
- Search plants by location.
- View a specific plant by its ID.
- Add new plants through the web interface.
- Validate incoming data.
- Automatically generate unique IDs.
- Log every HTTP request to the terminal and a log file.
- Handle errors with appropriate HTTP status codes.

## Technologies

- Node.js
- HTML5
- CSS3
- JavaScript
- JSON
- Built-in Node.js modules: `http`, `fs/promises`, `crypto`

No external frameworks or server libraries 

## Project Structure

```text
plantcaretracker/
├── data/
│   └── plants.json
├── logs/
│   └── requests.log
├── modules/
│   ├── storage.js
│   ├── router.js
│   └── logger.js
├── public/
│   ├── index.html
│   ├── style.css
│   └── app.js
├── server.js
├── package.json
└── README.md
```

## Installation and Setup

### Requirements

- Node.js LTS
- npm

### Run the project

1. Clone the repository:

```bash
git clone https://github.com/arabdrakh/plantcaretracker.git
```

2. Open

```bash
cd plantcaretracker
```

3. Start the server:

```bash
npm start
```

4. Open the application in your browser:

```text
http://localhost:3000
```

For development with automatic server restarts:

```bash
npm run dev
```

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/plants` | Get all plants |
| GET | `/api/plants?location=Kitchen` | Filter plants by location |
| GET | `/api/plants/:id` | Get a plant by ID |
| POST | `/api/plants` | Add a new plant |

### Example POST Request

Endpoint:

```text
POST /api/plants
```

Request body:

```json
{
  "name": "Monstera",
  "species": "Monstera Deliciosa",
  "location": "Living Room",
  "wateringInterval": 7,
  "isHealthy": true
}
```

A successful request returns status code `201 Created` and the newly created plant with a generated ID.

## Data Storage

Plant records are stored in `data/plants.json`.

Each plant contains:

- `id` - unique identifier
- `name` - plant name
- `species` - plant species
- `location` - room or location
- `wateringInterval` - watering interval in days
- `isHealthy` - plant health status

The application uses asynchronous file operations from `node:fs/promises`.

If the data file does not exist, the application creates it with an empty JSON array. Invalid JSON data results in a server error.

## Request Logging

All completed HTTP requests are logged in `logs/requests.log`.

Each log entry contains:

- Timestamp
- HTTP method
- Request URL
- Response status code
- Request duration

Logs are written automatically while the server is running.

## Error Handling

The application handles common errors:

- `400 Bad Request` - invalid JSON or missing/invalid fields.
- `404 Not Found` - requested plant or route does not exist.
- `405 Method Not Allowed` - unsupported HTTP method for a known API route.
- `500 Internal Server Error` - unexpected server-side error.

Error responses are returned in JSON format for API requests.


