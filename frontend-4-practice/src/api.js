async function fetchJson(url, signal) {
  const response = await fetch(url, { signal });
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  return response.json();
}

export function fetchToday(signal) {
  return fetchJson('/api/booking/today', signal);
}

export async function fetchSlots(date, signal) {
  const params = new URLSearchParams(date);
  const result = await fetchJson(`/api/slots?${params}`, signal);
  const matches = ['day', 'month', 'year'].every(key => result.date?.[key] === date[key]);
  if (!matches || !Array.isArray(result.slots)) throw new Error('Некорректный ответ расписания.');
  return result.slots;
}
