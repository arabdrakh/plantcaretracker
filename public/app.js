const $ = id => document.getElementById(id);
const form = $('plantForm');
const filters = $('filters');
const list = $('plantsList');
const message = $('message');
let page = 1, totalPages = 1, editingId = null;

async function run(action, output = message) {
    try {
        return await action();
    } catch (err) {
        output.textContent = err.message;
    }
}

async function api(url, options = {}) {
    const response = await fetch(url, options);
    if (response.status === 204) return;
    const data = await response.json();
    if (!response.ok) throw new Error(data.details?.map(d => d.message).join(', ') || data.error);
    return data;
}

async function loadCategories() {
    for (const category of await api('/api/categories')) {
        $('category_id').add(new Option(category.name, category.id));
        $('filterCategory').add(new Option(category.name, category.id));
    }
}

async function loadPlants() {
    list.textContent = 'Loading...';
    $('prevButton').disabled = $('nextButton').disabled = true;
    const query = new URLSearchParams(new FormData(filters));
    query.set('page', page);
    try {
        const { data, pagination } = await api('/api/plants?' + query);
        totalPages = pagination.totalPages;
        if (page > totalPages) {
            page = totalPages;
            return loadPlants();
        }
        list.replaceChildren(...data.map(renderPlant));
        if (!data.length) list.textContent = 'No plants found.';
        $('pageInfo').textContent = `Page ${page} of ${totalPages}`;
        $('prevButton').disabled = page <= 1;
        $('nextButton').disabled = page >= totalPages;
    } catch (err) {
        list.textContent = err.message;
    }
    await run(async () => {
        const stats = await api('/api/plants/stats');
        $('stats').textContent = `Total plants: ${stats.total} | Healthy: ${stats.healthy} | Needs care: ${stats.needsCare}`;
    }, $('stats'));
}

function element(tag, text = '') {
    const el = document.createElement(tag);
    el.textContent = text;
    return el;
}

function renderPlant(plant) {
    const card = element('div');
    card.className = 'plant';
    const edit = element('button', 'Edit');
    const remove = element('button', 'Delete');
    edit.onclick = () => editPlant(plant.id);
    remove.onclick = () => deletePlant(plant.id);
    remove.className = 'delete';
    card.append(element('h3', plant.name),
        element('p', `Species: ${plant.species} | Location: ${plant.location} | Category: ${plant.categoryName}`),
        element('p', `Water every ${plant.wateringInterval} days`),
        element('p', plant.isHealthy ? 'Healthy' : 'Needs care'), edit, remove);
    return card;
}

async function editPlant(id) {
    await run(async () => {
        const plant = await api('/api/plants/' + id);
        for (const field of ['name', 'species', 'location', 'wateringInterval', 'category_id']) $(field).value = plant[field];
        $('isHealthy').checked = plant.isHealthy;
        showFormMode(id);
        form.scrollIntoView();
    });
}

async function deletePlant(id) {
    if (!confirm('Are you sure you want to delete this plant?')) return;
    await run(async () => {
        await api('/api/plants/' + id, { method: 'DELETE' });
        if (editingId === id) resetForm();
        message.textContent = 'Plant deleted successfully!';
        await loadPlants();
    });
}

function showFormMode(id = null) {
    editingId = id;
    $('formTitle').textContent = editingId ? 'Edit Plant' : 'Add a Plant';
    $('submitButton').textContent = editingId ? 'Save Changes' : 'Add Plant';
    $('cancelButton').hidden = !editingId;
}

function resetForm() {
    form.reset();
    showFormMode();
}

form.onsubmit = async event => {
    event.preventDefault();
    const plant = Object.fromEntries(new FormData(form));
    plant.wateringInterval = Number(plant.wateringInterval);
    plant.category_id = Number(plant.category_id);
    plant.isHealthy = $('isHealthy').checked;
    await run(async () => {
        await api(editingId ? '/api/plants/' + editingId : '/api/plants', {
            method: editingId ? 'PUT' : 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(plant)
        });
        message.textContent = editingId ? 'Plant updated successfully!' : 'Plant added successfully!';
        resetForm();
        await loadPlants();
    });
};

$('cancelButton').onclick = resetForm;
filters.onsubmit = event => { event.preventDefault(); page = 1; loadPlants(); };
$('showAllButton').onclick = () => { filters.reset(); page = 1; loadPlants(); };
$('prevButton').onclick = () => { if (page > 1) { page--; loadPlants(); } };
$('nextButton').onclick = () => { if (page < totalPages) { page++; loadPlants(); } };

async function searchExternal() {
    const box = $('external-result');
    box.textContent = 'Searching books...';
    await run(async () => {
        const books = await api('/api/external?query=' + encodeURIComponent($('externalQuery').value));
        box.replaceChildren(...books.map(book => element('p', `${book.title} | ${book.author} | ${book.first_publish_year ?? 'Unknown'}`)));
    }, box);
}
$('externalButton').onclick = searchExternal;
$('externalQuery').onkeydown = event => { if (event.key === 'Enter') { event.preventDefault(); searchExternal(); } };

$('externalQuery').value = 'plants';
searchExternal();

loadCategories().then(loadPlants).catch(err => {
    message.textContent = err.message;
    list.textContent = err.message;
});
