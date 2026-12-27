const plantsList = document.getElementById('plantsList');
const form = document.getElementById('plantForm');
const message = document.getElementById('message');

const $ = id => document.getElementById(id);

let page = 1;
let totalPages = 1;
let editingId = null;
async function loadCategories() {
 const categories=await api('/api/categories');
 for(const c of categories) for(const id of ['category_id','filterCategory']){
 const o=document.createElement('option');o.value=c.id;o.textContent=c.name;$(id).append(o);
 }
}

async function searchExternal(query) {
    const box = $('external-result');
    const search = query.trim();

    if (!search) {
        box.textContent = 'Enter a search term.';
        return;
    }

    box.textContent = 'Searching books...';

    try {
        const data = await api(
            `/api/external?query=${encodeURIComponent(search)}`
        );

        box.textContent = '';

        if (!data.length) {
            box.textContent = 'No books found.';
            return;
        }

        data.forEach(book => {
            const li = document.createElement('li');

            const title = document.createElement('strong');
            title.textContent = book.title;

            const details = document.createElement('p');
            details.textContent =
                `Author: ${book.author || 'Unknown'} | Year: ${book.first_publish_year || 'Unknown'}`;

            li.append(title, details);
            box.appendChild(li);
        });

    } catch (error) {
        box.textContent = error.message || 'Books are currently unavailable.';
    }
}


async function api(url, options = {}) {
    const response = await fetch(url, options);

    if (response.status === 204) return null;

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.details?.map(d => d.message).join(', ') || data.message || data.error);
    }

    return data;
}

async function loadPlants() {
    plantsList.textContent = 'Loading...';

    const query = new URLSearchParams({
        search: $('search').value.trim(),
        location: $('filterLocation').value.trim(),
        categoryId: $('filterCategory').value,
        sort: $('sort').value,
        order: $('order').value,
        limit: $('limit').value,
        page
    });

    try {
        const result = await api(`/api/plants?${query}`);

        plantsList.textContent = '';
        totalPages = result.pagination.totalPages;

        if (!result.data.length) {
            plantsList.textContent = 'No plants found.';
        }

        result.data.forEach(renderPlant);

        $('pageInfo').textContent = `Page ${page} of ${totalPages}`;
        $('prevButton').disabled = page <= 1;
        $('nextButton').disabled = page >= totalPages;

        await loadStats();

    } catch (error) {
        plantsList.textContent = error.message;
    }
}

async function loadStats() {
    const stats = await api('/api/plants/stats');

    $('stats').textContent =
        `Total plants: ${stats.total} | Healthy: ${stats.healthy} | Needs care: ${stats.needsCare}`;
}

function renderPlant(plant) {
    const card = document.createElement('div');
    card.className = 'plant';

    const name = document.createElement('h3');
    name.textContent = plant.name;

    const details = document.createElement('p');
    details.textContent =
        `Species: ${plant.species} | Location: ${plant.location} | Category: ${plant.categoryName}`;

    const watering = document.createElement('p');
    watering.textContent = `Water every ${plant.wateringInterval} days`;

    const health = document.createElement('p');
    health.textContent = plant.isHealthy ? 'Healthy' : 'Needs care';

    const edit = document.createElement('button');
    edit.textContent = 'Edit';
    edit.addEventListener('click', () => editPlant(plant.id));

    const remove = document.createElement('button');
    remove.textContent = 'Delete';
    remove.className = 'delete';
    remove.addEventListener('click', () => deletePlant(plant.id));

    card.append(name, details, watering, health, edit, remove);
    plantsList.appendChild(card);
}

async function editPlant(id) {
    try {
        const plant = await api(`/api/plants/${id}`);

        editingId = id;

        $('name').value = plant.name;
        $('species').value = plant.species;
        $('location').value = plant.location;
        $('wateringInterval').value = plant.wateringInterval;
        $('isHealthy').checked = plant.isHealthy;
        $('category_id').value = plant.category_id;

        $('formTitle').textContent = 'Edit Plant';
        $('submitButton').textContent = 'Save Changes';
        $('cancelButton').hidden = false;

        form.scrollIntoView();

    } catch (error) {
        message.textContent = error.message;
    }
}

async function deletePlant(id) {
    if (!confirm('Are you sure you want to delete this plant?')) return;

    try {
        await api(`/api/plants/${id}`, { method: 'DELETE' });

        if (plantsList.children.length === 1 && page > 1) page--;

        message.textContent = 'Plant deleted successfully!';
        await loadPlants();

    } catch (error) {
        message.textContent = error.message;
    }
}

function resetForm() {
    editingId = null;
    form.reset();

    $('formTitle').textContent = 'Add a Plant';
    $('submitButton').textContent = 'Add Plant';
    $('cancelButton').hidden = true;
}

form.addEventListener('submit', async event => {
    event.preventDefault();

    const plant = {
        name: $('name').value,
        species: $('species').value,
        location: $('location').value,
        wateringInterval: Number($('wateringInterval').value),
        isHealthy: $('isHealthy').checked,
        category_id: Number($('category_id').value)
    };

    try {
        await api(editingId ? `/api/plants/${editingId}` : '/api/plants', {
            method: editingId ? 'PUT' : 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(plant)
        });

        message.textContent = editingId
            ? 'Plant updated successfully!'
            : 'Plant added successfully!';

        resetForm();
        await loadPlants();

    } catch (error) {
        message.textContent = error.message;
    }
});

$('cancelButton').addEventListener('click', resetForm);

$('filterButton').addEventListener('click', () => {
    page = 1;
    loadPlants();
});

$('showAllButton').addEventListener('click', () => {
    $('search').value = '';
    $('filterLocation').value = '';
    $('filterCategory').value = '';
    $('sort').value = 'name';
    $('order').value = 'asc';
    $('limit').value = '10';
    page = 1;
    loadPlants();
});

$('prevButton').addEventListener('click', () => {
    if (page > 1) {
        page--;
        loadPlants();
    }
});

$('nextButton').addEventListener('click', () => {
    if (page < totalPages) {
        page++;
        loadPlants();
    }
});

$('externalButton').addEventListener('click', () => {
    searchExternal($('externalQuery').value);
});

$('externalQuery').addEventListener('keydown', event => {
    if (event.key === 'Enter') {
        event.preventDefault();
        searchExternal($('externalQuery').value);
    }
});

searchExternal('plants');
