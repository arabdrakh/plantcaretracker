# Plant Care Tracker — Assignment 3

## Run

1. Create an empty `plantcaretracker` database in pgAdmin.
2. Open Query Tool for that empty database. Run `db/setup.sql` once (creates both tables and inserts 3 categories and 20 plants). Alternatively, run `db/schema.sql` then `db/seed.sql` instead. Do not run both methods. If setup fails, run `ROLLBACK;` before retrying on an empty database.
3. Copy `.env.example` to `.env` and enter your PostgreSQL password (URL-encode special characters). Change port 5432 if needed.
4. Run `npm ci`, then `npm start` (Node.js 22+ recommended).
5. Open http://localhost:3000. Check the database time in the terminal.

## API

| Method | Path |
| --- | --- |
| GET, POST | `/api/plants` |
| GET, PUT, PATCH, DELETE | `/api/plants/:id` |
| GET | `/api/plants/stats` |
| GET | `/api/categories` |
| GET | `/api/external?query=plant%20care` |

Filter example: `/api/plants?location=Kitchen&search=aloe&categoryId=2&sort=name&order=desc&page=1&limit=5`.

POST/PUT example:

```json
{
  "name": "Gardenia",
  "species": "Gardenia Jasminoides",
  "location": "Balcony",
  "wateringInterval": 4,
  "isHealthy": true,
  "category_id": 1
}
```

PATCH example: `{ "isHealthy": false }`.

## Database

One category has many plants. `ON DELETE RESTRICT` prevents deleting categories still used by plants, so plant records are not lost. Duplicate name and location return 409; an unknown category returns 400.

External API: Open Library (plant care books).

AI use: ChatGPT assisted with code review, simplification, fixes and testing.
