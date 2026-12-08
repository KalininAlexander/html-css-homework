export function getToday() {
  const now = new Date();
  return { day: now.getDate(), month: now.getMonth(), year: now.getFullYear() };
}

const times = ['11:00', '12:30', '14:30', '16:00'];
const closedSlots = times.map(time => ({ time, available: false }));
const regularSlots = times.map(time => ({ time, available: true }));

export function getSlots(date) {
  if (date.getDay() === 1) return closedSlots;
  return regularSlots.map((slot, index) => ({
    ...slot,
    available: index !== date.getDate() % times.length,
  }));
}
