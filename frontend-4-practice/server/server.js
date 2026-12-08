import { getSlots, getToday } from './database.js';

const DELAY_MS = 650;

function readDate(params) {
  const parts = ['day', 'month', 'year'].map(key => params.get(key));
  if (parts.some(value => value === null || !/^\d+$/.test(value))) return null;

  const [day, month, year] = parts.map(Number);
  const date = new Date(year, month, day);
  return date.getFullYear() === year && date.getMonth() === month && date.getDate() === day
    ? { day, month, year }
    : null;
}

function attachApi({ middlewares }) {
  middlewares.use((request, response, next) => {
    const { pathname, searchParams } = new URL(request.url, 'http://localhost');
    if (pathname !== '/api/booking/today' && pathname !== '/api/slots') return next();

    function send(status, body) {
      response.writeHead(status, {
        'Content-Type': 'application/json; charset=utf-8',
        'Cache-Control': 'no-store',
      });
      response.end(JSON.stringify(body));
    }

    const timer = setTimeout(() => {
      if (request.method !== 'GET') {
        response.setHeader('Allow', 'GET');
        return send(405, { error: 'Поддерживается только GET.' });
      }
      if (pathname === '/api/booking/today') return send(200, getToday());

      const date = readDate(searchParams);
      if (!date) return send(400, { error: 'Укажите корректную дату.' });

      const day = new Date(date.year, date.month, date.day);
      return send(200, { date, slots: getSlots(day) });
    }, DELAY_MS);
    response.once('close', () => clearTimeout(timer));
  });
}

export default function bookingApi() {
  return { name: 'booking-api', configureServer: attachApi, configurePreviewServer: attachApi };
}
