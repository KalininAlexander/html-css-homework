export const monthFormat = new Intl.DateTimeFormat('ru-RU', { month: 'long', year: 'numeric' });
export const shortDateFormat = new Intl.DateTimeFormat('ru-RU', { day: 'numeric', month: 'long' });
export const fullDateFormat = new Intl.DateTimeFormat('ru-RU', {
  weekday: 'long', day: 'numeric', month: 'long', year: 'numeric',
});

export function capitalize(value) {
  return value[0].toUpperCase() + value.slice(1);
}

export function buildCalendarGrid(year, month) {
  const offset = (new Date(year, month, 1).getDay() + 6) % 7;
  const length = new Date(year, month + 1, 0).getDate();
  return [...Array(offset).fill(null), ...Array.from({ length }, (_, index) => index + 1)];
}
