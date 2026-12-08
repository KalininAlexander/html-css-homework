const timeSlots = ['11:00', '12:30', '14:30', '16:00'];
const monthFormat = new Intl.DateTimeFormat('ru-RU', { month: 'long', year: 'numeric' });
const shortDateFormat = new Intl.DateTimeFormat('ru-RU', { day: 'numeric', month: 'long' });
const fullDateFormat = new Intl.DateTimeFormat('ru-RU', {
  weekday: 'long', day: 'numeric', month: 'long', year: 'numeric',
});

function capitalize(value) {
  return value[0].toUpperCase() + value.slice(1);
}

function buildCalendarGrid(year, month) {
  const offset = (new Date(year, month, 1).getDay() + 6) % 7;
  const length = new Date(year, month + 1, 0).getDate();
  return [...Array(offset).fill(null), ...Array.from({ length }, (_, index) => index + 1)];
}

// Учебное расписание, привязанное к дате.
function occupiedTimes(date) {
  if (date.getDay() === 1) return timeSlots;
  return [timeSlots[date.getDate() % timeSlots.length]];
}

function init() {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const state = {
    month: new Date(today.getFullYear(), today.getMonth(), 1),
    date: today,
    time: '',
  };

  const form = document.querySelector('#appointment');
  const monthLabel = document.querySelector('#month');
  const days = document.querySelector('#days');
  const times = document.querySelector('#times');
  const selectedDay = document.querySelector('#selected-day');
  const noTimes = document.querySelector('#no-times');
  const summary = document.querySelector('#summary');
  const feedback = document.querySelector('#feedback');
  const next = document.querySelector('.continue');

  function renderCalendar() {
    const year = state.month.getFullYear();
    const month = state.month.getMonth();
    monthLabel.textContent = capitalize(monthFormat.format(state.month));

    days.innerHTML = buildCalendarGrid(year, month).map(day => {
      if (day === null) return '<span aria-hidden="true"></span>';
      const date = new Date(year, month, day);
      return `<label class="choice">
        <input class="visually-hidden" type="radio" name="day" value="${day}"
          aria-label="${fullDateFormat.format(date)}"
          ${+date === +state.date ? 'checked' : ''} ${date < today ? 'disabled' : ''}>
        <span>${day}</span>
      </label>`;
    }).join('');
  }

  function renderTimeSlots() {
    selectedDay.textContent = state.date ? shortDateFormat.format(state.date) : 'Выберите дату';
    const occupied = state.date ? occupiedTimes(state.date) : [];
    noTimes.hidden = occupied.length !== timeSlots.length;
    times.innerHTML = state.date ? timeSlots.map(time => `<label class="choice slot">
      <input class="visually-hidden" type="radio" name="time" value="${time}"
        ${occupied.includes(time) ? 'disabled' : ''}>
      <span>${time} <small>${occupied.includes(time) ? 'занято' : 'свободно'}</small></span>
    </label>`).join('') : '';
  }

  function updateBottomBar() {
    summary.textContent = state.date
      ? capitalize(fullDateFormat.format(state.date)) + (state.time ? ' • ' + state.time : ' • Выберите время')
      : 'Выберите дату и время';
    next.disabled = !state.time;
    feedback.textContent = '';
  }

  function changeMonth(offset) {
    state.month = new Date(state.month.getFullYear(), state.month.getMonth() + offset, 1);
    const firstAvailable = state.month < today ? today : state.month;
    state.date = firstAvailable.getFullYear() === state.month.getFullYear()
      && firstAvailable.getMonth() === state.month.getMonth() ? firstAvailable : null;
    state.time = '';
    renderCalendar();
    renderTimeSlots();
    updateBottomBar();
  }

  document.querySelector('#previous-month').addEventListener('click', () => changeMonth(-1));
  document.querySelector('#next-month').addEventListener('click', () => changeMonth(1));

  form.addEventListener('change', event => {
    const input = event.target;
    if (input.name === 'day') {
      state.date = new Date(state.month.getFullYear(), state.month.getMonth(), Number(input.value));
      state.time = '';
      renderTimeSlots();
    }
    if (input.name === 'time') {
      state.time = input.value;
      for (const slot of times.querySelectorAll('input:not(:disabled)')) {
        slot.parentElement.querySelector('small').textContent = slot.checked ? 'выбрано' : 'свободно';
      }
    }
    updateBottomBar();
  });

  form.addEventListener('submit', event => {
    event.preventDefault();
    if (state.time) feedback.textContent = 'Дата и время выбраны.';
  });

  renderCalendar();
  renderTimeSlots();
  updateBottomBar();
}

document.addEventListener('DOMContentLoaded', init);
