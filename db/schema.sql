BEGIN;

CREATE TABLE care_categories (
    id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    name TEXT NOT NULL UNIQUE
);

CREATE TABLE plants (
    id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    name TEXT NOT NULL,
    species TEXT NOT NULL,
    location TEXT NOT NULL,
    watering_days INTEGER NOT NULL CHECK (watering_days BETWEEN 1 AND 365),
    is_healthy BOOLEAN NOT NULL,
    category_id INTEGER NOT NULL REFERENCES care_categories(id) ON DELETE RESTRICT,
    UNIQUE (name, location)
);