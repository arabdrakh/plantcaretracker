# Plant Care Tracker
## Setup
1. Install PostgreSQL and create an empty database named `plantcaretracker`.
2. Copy `.env.example` to `.env` and replace YOUR_PASSWORD with your PostgreSQL password.
3. Run `npm install`.
4. In pgAdmin Query Tool, execute `db/schema.sql`, then `db/seed.sql`.
5. Run `npm start` and open http://localhost:3000.
## API
GET/POST /api/plants; GET/PUT/PATCH/DELETE /api/plants/:id; GET /api/plants/stats; GET /api/categories; GET /api/external?query=plants.
## ER diagram
care_categories (id PK, name UNIQUE) 1 --- N plants (id PK, category_id FK, name, species, location, watering_days, is_healthy).
ON DELETE RESTRICT prevents deleting a category while plants reference it.
External API: Open Library, selected for plant care book search. AI: ChatGPT assisted debugging, SQL migration and report preparation. Live database and API testing must be performed locally.
