import { shortDateFormat } from './schedule.js';

export default function TimeSlots({ date, slots, status, selectedTime, onTimeChange }) {
  return (
    <fieldset className="availability">
      <legend className="visually-hidden">Выберите время</legend>
      <p className="selected-day">{date ? shortDateFormat.format(date) : 'Выберите дату'}</p>
      {status === 'loading' && <p role="status" className="no-times">Загрузка слотов…</p>}
      {status === 'error' && <p role="alert" className="no-times">Не удалось загрузить слоты. Выберите другой день или обновите страницу.</p>}
      <div className="times">
        {slots.map(({ time, available }) => (
          <label className="choice slot" key={time}>
            <input
              className="visually-hidden" type="radio" name="time" value={time}
              disabled={!available} checked={selectedTime === time} onChange={() => onTimeChange(time)}
            />
            <span>{time} <small>{!available ? 'занято' : selectedTime === time ? 'выбрано' : 'свободно'}</small></span>
          </label>
        ))}
      </div>
      {status === 'ready' && !slots.some(slot => slot.available) && (
        <p className="no-times">На этот день свободных слотов нет. Выберите другую дату.</p>
      )}
    </fieldset>
  );
}
