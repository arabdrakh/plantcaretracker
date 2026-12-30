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

INSERT INTO care_categories (name) VALUES
    ('Houseplants'), ('Succulents'), ('Herbs');

INSERT INTO plants (name, species, location, watering_days, is_healthy, category_id)
SELECT v.name, v.species, v.location, v.watering_days, v.is_healthy, c.id
FROM (VALUES
    ('Monstera', 'Monstera Deliciosa', 'Living Room', 7, TRUE, 'Houseplants'),
    ('Aloe Vera', 'Aloe Barbadensis', 'Kitchen', 14, TRUE, 'Succulents'),
    ('Snake Plant', 'Dracaena Trifasciata', 'Bedroom', 10, TRUE, 'Succulents'),
    ('Peace Lily', 'Spathiphyllum', 'Living Room', 5, TRUE, 'Houseplants'),
    ('Spider Plant', 'Chlorophytum', 'Kitchen', 7, FALSE, 'Houseplants'),
    ('Cactus', 'Cactaceae', 'Bedroom', 21, TRUE, 'Succulents'),
    ('Pothos', 'Epipremnum Aureum', 'Office', 7, TRUE, 'Houseplants'),
    ('Rubber Plant', 'Ficus Elastica', 'Living Room', 8, TRUE, 'Houseplants'),
    ('Jade Plant', 'Crassula Ovata', 'Kitchen', 14, FALSE, 'Succulents'),
    ('Orchid', 'Phalaenopsis', 'Bedroom', 7, TRUE, 'Houseplants'),
    ('Boston Fern', 'Nephrolepis Exaltata', 'Bathroom', 3, TRUE, 'Houseplants'),
    ('ZZ Plant', 'Zamioculcas Zamiifolia', 'Office', 14, TRUE, 'Houseplants'),
    ('Basil', 'Ocimum Basilicum', 'Kitchen', 2, TRUE, 'Herbs'),
    ('Lavender', 'Lavandula', 'Balcony', 5, FALSE, 'Herbs'),
    ('Rosemary', 'Salvia Rosmarinus', 'Balcony', 4, TRUE, 'Herbs'),
    ('Fiddle Leaf Fig', 'Ficus Lyrata', 'Living Room', 7, TRUE, 'Houseplants'),
    ('Calathea', 'Calathea Orbifolia', 'Bedroom', 5, FALSE, 'Houseplants'),
    ('Mint', 'Mentha', 'Kitchen', 3, TRUE, 'Herbs'),
    ('Succulent', 'Echeveria', 'Office', 14, TRUE, 'Succulents'),
    ('Chinese Evergreen', 'Aglaonema', 'Living Room', 7, TRUE, 'Houseplants')
) AS v(name, species, location, watering_days, is_healthy, category_name)
JOIN care_categories c ON c.name = v.category_name;

COMMIT;

SELECT (SELECT COUNT(*) FROM care_categories) AS categories,
       (SELECT COUNT(*) FROM plants) AS plants;
