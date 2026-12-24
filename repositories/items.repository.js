import { readFile, writeFile } from 'node:fs/promises';

const file = new URL('../data/plants.json', import.meta.url);

export async function getAll() {
    return JSON.parse(await readFile(file, 'utf8'));
}

export async function getById(id) {
    const plants = await getAll();
    return plants.find(plant => plant.id === id);
}

export async function saveAll(plants) {
    await writeFile(file, JSON.stringify(plants, null, 2));
}

export async function create(plant) {
    const plants = await getAll();
    plants.push(plant);
    await saveAll(plants);
    return plant;
}

export async function update(id, data) {
    const plants = await getAll();
    const index = plants.findIndex(plant => plant.id === id);

    if (index === -1) return null;

    plants[index] = { ...data, id };
    await saveAll(plants);
    return plants[index];
}

export async function remove(id) {
    const plants = await getAll();
    const filtered = plants.filter(plant => plant.id !== id);

    if (filtered.length === plants.length) return false;

    await saveAll(filtered);
    return true;
}