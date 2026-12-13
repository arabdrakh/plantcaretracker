const plantsList = document.getElementById('plantsList');
const plantForm = document.getElementById('plantForm');
const message = document.getElementById('message');

async function loadPlants(location = '') {
    try {
        let url = '/api/plants';

        if (location) {
            url += `?location=${encodeURIComponent(location)}`;
        }

        const response = await fetch(url);
        const plants = await response.json();

        plantsList.innerHTML = '';

        if (plants.length === 0) {
            plantsList.textContent = 'No plants found.';
            return;
        }

        plants.forEach(plant => {
            const card = document.createElement('div');
            card.className = 'plant';

            const name = document.createElement('h3');
            name.textContent = plant.name;

            const details = document.createElement('p');
            details.textContent =
                `Species: ${plant.species} | Location: ${plant.location}`;

            const watering = document.createElement('p');
            watering.textContent =
                `Water every ${plant.wateringInterval} days`;

            const health = document.createElement('p');
            health.textContent = plant.isHealthy ? 'Healthy' : 'Needs care';

            card.append(name, details, watering, health);
            plantsList.appendChild(card);
        });

    } catch (error) {
        message.textContent = 'Failed to load plants.';
    }
}

plantForm.addEventListener('submit', async (event) => {
    event.preventDefault();

    const plant = {
        name: document.getElementById('name').value,
        species: document.getElementById('species').value,
        location: document.getElementById('location').value,
        wateringInterval: Number(
            document.getElementById('wateringInterval').value
        ),
        isHealthy: document.getElementById('isHealthy').checked
    };

    try {
        const response = await fetch('/api/plants', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(plant)
        });

        const result = await response.json();

        if (!response.ok) {
            message.textContent = result.error;
            return;
        }

        message.textContent = 'Plant added successfully!';
        plantForm.reset();
        loadPlants();

    } catch (error) {
        message.textContent = 'Failed to add plant.';
    }
});

document.getElementById('filterButton').addEventListener('click', () => {
    const location = document.getElementById('filterLocation').value.trim();
    loadPlants(location);
});

document.getElementById('showAllButton').addEventListener('click', () => {
    document.getElementById('filterLocation').value = '';
    loadPlants();
});

loadPlants();
