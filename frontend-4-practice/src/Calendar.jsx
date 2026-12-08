import { buildCalendarGrid, capitalize, fullDateFormat, monthFormat } from './schedule.js';

const weekdays = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'];

export default function Calendar({ year, month, day, today, onMonthChange, onDayChange }) {
  return (
    <fieldset className="calendar">
      <legend className="visually-hidden">Выберите день</legend>
      <div className="month-navigation">
        <button type="button" className="month-button" aria-label="Предыдущий месяц" onClick={() => onMonthChange(-1)}>‹</button>
        <p className="month" aria-live="polite">{capitalize(monthFormat.format(new Date(year, month, 1)))}</p>
        <button type="button" className="month-button" aria-label="Следующий месяц" onClick={() => onMonthChange(1)}>›</button>
      </div>
      <div className="weekdays" aria-hidden="true">
        {weekdays.map(weekday => <span key={weekday}>{weekday}</span>)}
      </div>
      <div className="days">
        {buildCalendarGrid(year, month).map((number, index) => {
          if (number === null) return <span key={`empty-${index}`} aria-hidden="true" />;
          const date = new Date(year, month, number);
          return (
            <label className="choice" key={number}>
              <input
                className="visually-hidden" type="radio" name="day" value={number}
                aria-label={fullDateFormat.format(date)} disabled={date < today}
                checked={number === day} onChange={() => onDayChange(number)}
              />
              <span>{number}</span>
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}
