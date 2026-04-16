// EventCard Component - displays a single event
export function EventCard({ event, onClick }) {
  const handleClick = () => {
    if (onClick) {
      onClick(event);
    }
    console.log('Event card clicked:', event.title);
  };

  const handleRegister = (e) => {
    e.stopPropagation();
    console.log('Register for event:', event.title);
  };

  const availableSeats = event.capacity - event.attendees;
  const isSoldOut = availableSeats <= 0;

  return (
    <div className="event-card">
      <div className="event-card__image-wrapper">
        <img 
          src={event.image} 
          alt={event.title}
          className="event-card__image"
        />
        <span className={`event-card__badge event-card__badge--${event.category.toLowerCase()}`}>
          {event.category}
        </span>
      </div>
      
      <div className="event-card__content">
        <div className="event-card__header">
          <h3 className="event-card__title">{event.title}</h3>
        </div>

        <p className="event-card__description">{event.description}</p>

        <div className="event-card__meta">
          <div className="event-card__meta-item">
            <span className="event-card__meta-label">Дата</span>
            <span className="event-card__meta-value">{event.date}</span>
          </div>
          <div className="event-card__meta-item">
            <span className="event-card__meta-label">Время</span>
            <span className="event-card__meta-value">{event.time}</span>
          </div>
        </div>

        <div className="event-card__location">
          <span className="event-card__location-icon">•</span>
          <span className="event-card__location-text">{event.location.name}</span>
        </div>

        <div className="event-card__tags">
          {event.tags.map((tag, idx) => (
            <span key={idx} className="event-card__tag">{tag}</span>
          ))}
        </div>

        <div className="event-card__footer">
          <div className="event-card__seats-info">
            <div className="event-card__seats-bar">
              <div 
                className="event-card__seats-filled"
                style={{ width: `${(event.attendees / event.capacity) * 100}%` }}
              ></div>
            </div>
            <span className={`event-card__seats-text ${isSoldOut ? 'sold-out' : ''}`}>
              {isSoldOut ? 'Нет билетов' : `${availableSeats} мест свободно`}
            </span>
          </div>

          <div className="event-card__price-section">
            <span className="event-card__price">
              {event.price === 0 ? 'Бесплатно' : `$${event.price}`}
            </span>
          </div>
        </div>

        <button
          className={`event-card__button ${isSoldOut ? 'event-card__button--disabled' : ''}`}
          onClick={handleRegister}
          disabled={isSoldOut}
        >
          {isSoldOut ? 'Нет билетов' : 'Зарегистрироваться'}
        </button>
      </div>
    </div>
  );
}
