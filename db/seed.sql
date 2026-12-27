INSERT INTO care_categories (name) VALUES
  ('Succulents'),
  ('Tropical'),
  ('Herbs')
ON CONFLICT (name) DO NOTHING;

INSERT INTO plants (name, watering_days, light_level, category_id)
SELECT v.name, v.watering_days, v.light_level, c.id
FROM (VALUES
  ('Aloe Vera', 14, 'high', 'Succulents'),
  ('Echeveria Elegans', 12, 'high', 'Succulents'),
  ('Snake Plant', 18, 'low', 'Succulents'),
  ('Jade Plant', 14, 'high', 'Succulents'),
  ('Haworthia Zebra', 16, 'medium', 'Succulents'),
  ('Christmas Cactus', 10, 'medium', 'Succulents'),
  ('Burro Tail', 15, 'high', 'Succulents'),
  ('Monstera Deliciosa', 7, 'medium', 'Tropical'),
  ('Peace Lily', 5, 'low', 'Tropical'),
  ('Fiddle Leaf Fig', 7, 'high', 'Tropical'),
  ('Pothos Golden', 8, 'low', 'Tropical'),
  ('Calathea Orbifolia', 5, 'medium', 'Tropical'),
  ('ZZ Plant', 21, 'low', 'Tropical'),
  ('Rubber Plant', 7, 'medium', 'Tropical'),
  ('Sweet Basil', 3, 'high', 'Herbs'),
  ('Mint', 3, 'medium', 'Herbs'),
  ('Rosemary', 6, 'high', 'Herbs'),
  ('Thyme', 5, 'high', 'Herbs'),
  ('Cilantro', 4, 'medium', 'Herbs'),
  ('Parsley', 4, 'medium', 'Herbs')
) AS v(name, watering_days, light_level, category_name)
JOIN care_categories c ON c.name = v.category_name
WHERE NOT EXISTS (
  SELECT 1 FROM plants p WHERE p.name = v.name
);
