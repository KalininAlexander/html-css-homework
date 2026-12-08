import { capitalize, fullDateFormat } from './schedule.js';

export default function BookingBottomBar({ date, time, confirmed }) {
  return (
    <footer className="actions">
      <output className="summary" form="appointment" aria-live="polite" aria-atomic="true">
        {date
          ? `${capitalize(fullDateFormat.format(date))} • ${time ?? 'Выберите время'}`
          : 'Выберите дату и время'}
      </output>
      <output className="feedback" form="appointment" aria-live="polite">
        {confirmed ? 'Дата и время выбраны.' : ''}
      </output>
      <button className="continue" type="submit" form="appointment" disabled={!time}>Продолжить</button>
    </footer>
  );
}
