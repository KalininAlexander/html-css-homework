const form = document.querySelector('#appointment');
const selectedDay = document.querySelector('#selected-day');
const feedback = document.querySelector('#feedback');
const next = document.querySelector('.continue');
const slots = [...form.querySelectorAll('[name="time"]')];
const occupiedByDay = { 10: ['16:00'], 12: ['14:30'], 14: ['14:30', '16:00'] };

function updateSchedule() {
  const day = form.elements.day.value;
  selectedDay.textContent = day + ' февраля';
  const occupied = occupiedByDay[day] ?? [];

  for (const slot of slots) {
    slot.disabled = occupied.includes(slot.value);
    if (slot.disabled) slot.checked = false;
  }

  for (const slot of slots) {
    const status = slot.disabled ? 'занято' : slot.checked ? 'выбрано' : 'свободно';
    slot.parentElement.querySelector('small').textContent = status;
  }

  next.disabled = slots.every(slot => slot.disabled);
}

form.addEventListener('change', event => {
  if (event.target.name === 'day') {
    for (const slot of slots) slot.checked = false;
  }
  feedback.textContent = '';
  updateSchedule();
});

form.addEventListener('submit', event => {
  event.preventDefault();
  const time = form.elements.time.value;

  if (!time) {
    feedback.textContent = 'Выберите свободное время.';
    slots.find(slot => !slot.disabled)?.focus();
    return;
  }

  feedback.textContent = 'Вы выбрали ' + form.elements.day.value + ' февраля, ' + time + '.';
});

updateSchedule();
