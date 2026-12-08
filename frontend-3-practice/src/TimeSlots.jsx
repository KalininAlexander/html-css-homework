import { shortDateFormat } from './schedule.js';

export default function TimeSlots({ date, slots, selectedTime, onTimeChange }) {
  return (
    <fieldset className="availability">
      <legend className="visually-hidden">Выберите время</legend>
      <p className="selected-day">{date ? shortDateFormat.format(date) : 'Выберите дату'}</p>
      <div className="times">
        {slots.map(({ time, occupied }) => (
          <label className="choice slot" key={time}>
            <input
              className="visually-hidden" type="radio" name="time" value={time}
              disabled={occupied} checked={selectedTime === time} onChange={() => onTimeChange(time)}
            />
            <span>{time} <small>{occupied ? 'занято' : selectedTime === time ? 'выбрано' : 'свободно'}</small></span>
          </label>
        ))}
      </div>
      {slots.length > 0 && slots.every(slot => slot.occupied) && (
        <p className="no-times">На этот день свободных слотов нет. Выберите другую дату.</p>
      )}
    </fieldset>
  );
}
