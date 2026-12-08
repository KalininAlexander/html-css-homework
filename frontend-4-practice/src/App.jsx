import { useEffect, useState } from 'react';
import Calendar from './Calendar.jsx';
import TimeSlots from './TimeSlots.jsx';
import BookingBottomBar from './BookingBottomBar.jsx';
import { fetchToday, fetchSlots } from './api.js';

export default function App() {
  const [todayRequest, setTodayRequest] = useState({ status: 'loading' });

  useEffect(() => {
    const request = new AbortController();
    fetchToday(request.signal)
      .then(today => {
        if (!request.signal.aborted) setTodayRequest({ status: 'ready', today });
      })
      .catch(() => {
        if (!request.signal.aborted) setTodayRequest({ status: 'error' });
      });
    return () => request.abort();
  }, []);

  return (
    <div className="booking">
      <header className="masthead">
        <span className="brand">СЕВЕР</span>
        <span className="business">БАРБЕРШОП</span>
      </header>
      {todayRequest.status === 'ready' ? <Booking today={todayRequest.today} /> : (
        <main className="content">
          <p className="step">Шаг 3 из 5</p>
          <h1 className="title">Дата и время</h1>
          {todayRequest.status === 'error'
            ? <p role="alert">Не удалось загрузить календарь. Обновите страницу, чтобы повторить запрос.</p>
            : <p role="status">Загрузка…</p>}
        </main>
      )}
    </div>
  );
}

function Booking({ today }) {
  const [selection, setSelection] = useState(today);
  const [selectedTime, setSelectedTime] = useState(null);
  const [slotsRequest, setSlotsRequest] = useState(null);
  const [confirmed, setConfirmed] = useState(false);

  const { year, month, day } = selection;
  const todayDate = new Date(today.year, today.month, today.day);
  const selectedDate = day === null ? null : new Date(year, month, day);
  const currentRequest = slotsRequest?.selection === selection ? slotsRequest : null;
  const status = currentRequest?.status ?? (selectedDate ? 'loading' : 'idle');
  const slots = currentRequest?.slots ?? [];

  useEffect(() => {
    if (selection.day === null) return;

    const request = new AbortController();
    fetchSlots(selection, request.signal)
      .then(slots => {
        if (!request.signal.aborted) setSlotsRequest({ selection, status: 'ready', slots });
      })
      .catch(() => {
        if (!request.signal.aborted) setSlotsRequest({ selection, status: 'error' });
      });
    return () => request.abort();
  }, [selection]);

  function selectDate(nextSelection) {
    setSelection(nextSelection);
    setSelectedTime(null);
    setConfirmed(false);
  }

  function handleMonthChange(offset) {
    const first = new Date(year, month + offset, 1);
    const nextYear = first.getFullYear();
    const nextMonth = first.getMonth();
    const todayIsInMonth = today.year === nextYear && today.month === nextMonth;
    selectDate({
      year: nextYear,
      month: nextMonth,
      day: todayIsInMonth ? today.day : first >= todayDate ? 1 : null,
    });
  }

  function handleTimeChange(time) {
    setSelectedTime(time);
    setConfirmed(false);
  }

  function handleSubmit(event) {
    event.preventDefault();
    if (selectedTime) setConfirmed(true);
  }

  return (
    <>
      <main className="content">
        <p className="step">Шаг 3 из 5</p>
        <h1 className="title">Дата и время</h1>
        <form className="appointment" id="appointment" onSubmit={handleSubmit}>
          <Calendar
            year={year} month={month} day={day} today={todayDate}
            onMonthChange={handleMonthChange}
            onDayChange={day => selectDate({ year, month, day })}
          />
          <TimeSlots
            date={selectedDate} slots={slots} status={status}
            selectedTime={selectedTime} onTimeChange={handleTimeChange}
          />
        </form>
      </main>
      <BookingBottomBar date={selectedDate} time={selectedTime} confirmed={confirmed} />
    </>
  );
}
