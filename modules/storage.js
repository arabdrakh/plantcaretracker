
import { readFile, writeFile } from 'node:fs/promises';

const DATA_FILE = new URL('../data/plants.json', import.meta.url);


export async function getAll() {
  try {
    const data = await readFile(DATA_FILE, 'utf-8');
    return JSON.parse(data);
  } catch (error) {
    if (error.code === 'ENOENT') {
      await writeFile(DATA_FILE, '[]');
      return [];
    }

    throw error;
  }
}

export async function getById(id) {
  const plants = await getAll();
  return plants.find(plant => plant.id === id);
}

export async function create(data) {
  const plants = await getAll();

  const newPlant = {
    id: crypto.randomUUID(),
    ...data
  };

  plants.push(newPlant);

  await writeFile(
    DATA_FILE,
    JSON.stringify(plants, null, 2)
  );

  return newPlant;
}
