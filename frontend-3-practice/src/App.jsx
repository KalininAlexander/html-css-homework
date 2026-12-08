import { useState } from 'react';
import Calendar from './Calendar.jsx';
import TimeSlots from './TimeSlots.jsx';
import BookingBottomBar from './BookingBottomBar.jsx';
import { occupiedTimes, timeSlots } from './schedule.js';

function getSlots(date) {
  if (!date) return [];
  const occupied = occupiedTimes(date);
  return timeSlots.map(time => ({ time, occupied: occupied.includes(time) }));
}

export default function App() {
  const [today] = useState(() => {
    const date = new Date();
    date.setHours(0, 0, 0, 0);
    return date;
  });
  const [currentYear, setCurrentYear] = useState(today.getFullYear());
  const [currentMonth, setCurrentMonth] = useState(today.getMonth());
  const [selectedDay, setSelectedDay] = useState(today.getDate());
  const [selectedTime, setSelectedTime] = useState(null);
  const [slots, setSlots] = useState(() => getSlots(today));
  const [confirmed, setConfirmed] = useState(false);

  const selectedDate = selectedDay === null ? null : new Date(currentYear, currentMonth, selectedDay);

  function selectDate(date) {
    setSelectedDay(date?.getDate() ?? null);
    setSelectedTime(null);
    setSlots(getSlots(date));
    setConfirmed(false);
  }

  function handleMonthChange(offset) {
    const first = new Date(currentYear, currentMonth + offset, 1);
    const nextYear = first.getFullYear();
    const nextMonth = first.getMonth();
    const todayIsInMonth = today.getFullYear() === nextYear && today.getMonth() === nextMonth;

    setCurrentYear(nextYear);
    setCurrentMonth(nextMonth);
    selectDate(todayIsInMonth ? today : first >= today ? first : null);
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
    <div className="booking">
      <header className="masthead">
        <span className="brand">СЕВЕР</span>
        <span className="business">БАРБЕРШОП</span>
      </header>
      <main className="content">
        <p className="step">Шаг 3 из 5</p>
        <h1 className="title">Дата и время</h1>
        <form className="appointment" id="appointment" onSubmit={handleSubmit}>
          <Calendar
            year={currentYear} month={currentMonth} day={selectedDay} today={today}
            onMonthChange={handleMonthChange}
            onDayChange={day => selectDate(new Date(currentYear, currentMonth, day))}
          />
          <TimeSlots date={selectedDate} slots={slots} selectedTime={selectedTime} onTimeChange={handleTimeChange} />
        </form>
      </main>
      <BookingBottomBar date={selectedDate} time={selectedTime} confirmed={confirmed} />
    </div>
  );
}
