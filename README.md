# plantcaretracker

## Name: Aruzhan Abdrakharmanova
## Group: IT-2501

A simple web application for managing plants, tracking their health, and monitoring watering schedules. The project is built with Node.js and Express.js.

### Technologies

Node.js

Express.js

JavaScript (ES Modules)

HTML

CSS

Fetch API

JSON file storage

## Project Structure

```text
plantcaretracker/
├── server.js
├── app.js
├── routes/
│   └── plants.routes.js
├── controllers/
│   └── plants.controller.js
├── services/
│   └── plants.service.js
├── repositories/
│   └── plants.repository.js
├── middleware/
├── data/
│   └── plants.json
└── public/
    ├── index.html
    ├── style.css
    └── app.js
```

## Running the Application

```bash
npm start
```
open http://localhost:3000


## Filtering, Searching, Sorting and Pagination
```text
/api/plants?location=Bedroom

/api/plants?search=rose

/api/plants?sortBy=name&order=asc

/api/plants?page=1&limit=5
```

Combined:
```text
/api/plants?location=Bedroom&search=rose&sortBy=name&order=asc&page=1&limit=5
```

## Error Handling

200 - OK

201 - Created

204 - No Content

400 - Bad Request

404 - Not Found

405 - Method Not Allowed

409 - Conflict

500 - Internal Server Error