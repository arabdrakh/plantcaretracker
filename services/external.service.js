export async function searchExternalPlants(query) {
  const trimmed = query?.trim();
  if (!trimmed) {
    const err = new Error('Query parameter is required');
    err.status = 400;
    throw err;
  }

  const baseUrl = process.env.EXTERNAL_API_URL;
  if (!baseUrl) {
    const err = new Error('External API is not configured');
    err.status = 502;
    throw err;
  }

  const url = `${baseUrl}?q=${encodeURIComponent(trimmed)}&limit=5`;

  let response;
  try {
    response = await fetch(url);
  } catch (networkErr) {
    console.error('External API fetch failed:', networkErr.message);
    const err = new Error('External API unavailable');
    err.status = 502;
    throw err;
  }

  if (!response.ok) {
    const err = new Error('External API error');
    err.status = 502;
    throw err;
  }

  let data;
  try { data = await response.json(); } catch { throw Object.assign(new Error('External API error'), {status:502}); }
  const docs = Array.isArray(data.docs) ? data.docs : [];

  if (docs.length === 0) {
    const err = new Error('No results found');
    err.status = 404;
    throw err;
  }

  // Возвращаем только 3–5 нужных полей
  return docs.slice(0, 5).map((doc) => ({
    title: doc.title ?? 'Unknown',
    author: doc.author_name?.[0] ?? 'Unknown',
    first_publish_year: doc.first_publish_year ?? null,
    key: doc.key,
  }));
}
