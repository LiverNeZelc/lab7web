// CalendarView Component - displays event calendar
export function CalendarView({ events, onDateSelect }) {
  const currentDate = new Date(2026, 3, 15); // April 15, 2026
  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();
  
  const monthNames = [
    'Январь', 'Февраль', 'Март', 'Апрель', 'Май', 'Июнь',
    'Июль', 'Август', 'Сентябрь', 'Октябрь', 'Ноябрь', 'Декабрь'
  ];
  
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstDayOfMonth = new Date(year, month, 1).getDay();
  
  // Create event map by date
  const eventsByDate = {};
  events.forEach(event => {
    if (!eventsByDate[event.date]) {
      eventsByDate[event.date] = [];
    }
    eventsByDate[event.date].push(event);
  });

  const handleDateClick = (day) => {
    const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    if (onDateSelect && eventsByDate[dateStr]) {
      onDateSelect(dateStr, eventsByDate[dateStr]);
    }
    console.log('Calendar date clicked:', dateStr);
  };

  const handlePrevMonth = () => {
    console.log('Previous month clicked');
  };

  const handleNextMonth = () => {
    console.log('Next month clicked');
  };

  // Generate calendar grid
  const days = [];
  
  // Empty cells for days before month starts
  for (let i = 0; i < firstDayOfMonth; i++) {
    days.push(
      <div key={`empty-${i}`} className="calendar-view__day calendar-view__day--empty"></div>
    );
  }
  
  // Days of the month
  for (let day = 1; day <= daysInMonth; day++) {
    const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    const dayEvents = eventsByDate[dateStr] || [];
    const isToday = day === 15; // April 15 as "today"

    days.push(
      <div 
        key={day}
        className={`calendar-view__day ${isToday ? 'calendar-view__day--today' : ''} ${dayEvents.length > 0 ? 'calendar-view__day--has-events' : ''}`}
        onClick={() => handleDateClick(day)}
      >
        <div className="calendar-view__day-number">{day}</div>
        {dayEvents.length > 0 && (
          <div className="calendar-view__day-events">
            <div className="calendar-view__event-indicator">
              {dayEvents.map(evt => (
                <div key={evt.id} className="calendar-view__event-dot"></div>
              ))}
            </div>
            <div className="calendar-view__event-list">
              {dayEvents.map(evt => (
                <div key={evt.id} className="calendar-view__event-item">
                  {evt.title}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    );
  }

  const dayLabels = ['Чт', 'Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб'];

  return (
    <div className="calendar-view">
      <div className="calendar-view__header">
        <button 
          className="calendar-view__nav-button"
          onClick={handlePrevMonth}
        >
          ← Предыдущий
        </button>
        
        <h2 className="calendar-view__title">
          {monthNames[month]} {year}
        </h2>
        
        <button 
          className="calendar-view__nav-button"
          onClick={handleNextMonth}
        >
          Следующий →
        </button>
      </div>

      <div className="calendar-view__weekdays">
        {dayLabels.slice(1).map(day => (
          <div key={day} className="calendar-view__weekday">
            {day}
          </div>
        ))}
      </div>

      <div className="calendar-view__grid">
        {days}
      </div>

      <div className="calendar-view__legend">
        <div className="calendar-view__legend-item">
          <div className="calendar-view__legend-indicator calendar-view__legend-indicator--today"></div>
          <span>Today</span>
        </div>
        <div className="calendar-view__legend-item">
          <div className="calendar-view__legend-indicator calendar-view__legend-indicator--event"></div>
          <span>Event</span>
        </div>
      </div>
    </div>
  );
}
