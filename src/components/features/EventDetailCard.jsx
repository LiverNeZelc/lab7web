import { Attendee } from '../ui/Attendee';

// EventDetailCard Component - composite component showing event details with attendees
export function EventDetailCard({ event, attendees = [] }) {
  const handleExpandAttendees = () => {
    console.log('Expand attendees list');
  };

  const handleViewSpeakers = () => {
    console.log('View speakers details');
  };

  const handleShare = () => {
    console.log('Share event:', event.title);
  };

  const availableSeats = event.capacity - event.attendees;
  const occupancyPercent = (event.attendees / event.capacity) * 100;

  return (
    <div className="event-detail-card">
      <div className="event-detail-card__header">
        <div className="event-detail-card__header-content">
          <h2 className="event-detail-card__title">{event.title}</h2>
          <p className="event-detail-card__description">{event.description}</p>
          
          <div className="event-detail-card__badges">
            <span className={`event-detail-card__badge event-detail-card__badge--${event.category.toLowerCase()}`}>
              {event.category}
            </span>
            {event.tags.map((tag, idx) => (
              <span key={idx} className="event-detail-card__tag-badge">
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="event-detail-card__body">
        {/* Key Event Information */}
        <div className="event-detail-card__info-grid">
          <div className="event-detail-card__info-block">
            <span className="event-detail-card__info-icon">•</span>
            <div className="event-detail-card__info-text">
              <p className="event-detail-card__info-label">Дата</p>
              <p className="event-detail-card__info-value">{event.date}</p>
            </div>
          </div>

          <div className="event-detail-card__info-block">
            <span className="event-detail-card__info-icon">-</span>
            <div className="event-detail-card__info-text">
              <p className="event-detail-card__info-label">Время</p>
              <p className="event-detail-card__info-value">{event.time} - {event.endTime}</p>
            </div>
          </div>

          <div className="event-detail-card__info-block">
            <span className="event-detail-card__info-icon">◆</span>
            <div className="event-detail-card__info-text">
              <p className="event-detail-card__info-label">Место</p>
              <p className="event-detail-card__info-value">{event.location.name}</p>
            </div>
          </div>

          <div className="event-detail-card__info-block">
            <span className="event-detail-card__info-icon">$</span>
            <div className="event-detail-card__info-text">
              <p className="event-detail-card__info-label">Цена</p>
              <p className="event-detail-card__info-value">{event.price === 0 ? 'Бесплатно' : `$${event.price}`}</p>
            </div>
          </div>
        </div>

        {/* Attendance Status */}
        <div className="event-detail-card__attendance">
          <h3 className="event-detail-card__section-title">Статус регистрации</h3>
          <div className="event-detail-card__occupancy">
            <div className="event-detail-card__occupancy-bar">
              <div 
                className="event-detail-card__occupancy-fill"
                style={{ width: `${occupancyPercent}%` }}
              ></div>
            </div>
            <div className="event-detail-card__occupancy-text">
              <span className="event-detail-card__occupancy-number">
                {event.attendees}/{event.capacity}
              </span>
              <span className="event-detail-card__occupancy-percent">
                {occupancyPercent.toFixed(0)}% заполнено
              </span>
            </div>
          </div>
          <span className="event-detail-card__available-seats">
            {availableSeats > 0 
              ? `${availableSeats} мест свободно` 
              : 'Событие переполнено'}
          </span>
        </div>

        {/* Speakers */}
        {event.speakers && event.speakers.length > 0 && (
          <div className="event-detail-card__speakers">
            <h3 className="event-detail-card__section-title">Выступающие</h3>
            <div className="event-detail-card__speakers-list">
              {event.speakers.map((speaker, idx) => (
                <div key={idx} className="event-detail-card__speaker-item">
                  <span className="event-detail-card__speaker-icon">▻</span>
                  <span className="event-detail-card__speaker-name">{speaker}</span>
                </div>
              ))}
            </div>
            <button 
              className="event-detail-card__speakers-button"
              onClick={handleViewSpeakers}
            >
              Посмотреть полную биографию ораторов
            </button>
          </div>
        )}

        {/* Registered Attendees */}
        {attendees.length > 0 && (
          <div className="event-detail-card__attendees">
            <div className="event-detail-card__attendees-header">
              <h3 className="event-detail-card__section-title">Зарегистрированные участники</h3>
              <span className="event-detail-card__attendees-count">{attendees.length}</span>
            </div>

            {/* Compact View */}
            <div className="event-detail-card__attendees-avatars">
              {attendees.slice(0, 6).map(attendee => (
                <div key={attendee.id} className="event-detail-card__attendee-avatar">
                  <img 
                    src={attendee.avatar} 
                    alt={attendee.name}
                    title={attendee.name}
                  />
                </div>
              ))}
              {attendees.length > 6 && (
                <div className="event-detail-card__attendee-avatar event-detail-card__attendee-avatar--more">
                  +{attendees.length - 6}
                </div>
              )}
            </div>

            {/* Full List */}
            <div className="event-detail-card__attendees-list">
              {attendees.slice(0, 3).map(attendee => (
                <div key={attendee.id} className="event-detail-card__attendee-item">
                  <div className="event-detail-card__attendee-info">
                    <p className="event-detail-card__attendee-name">{attendee.name}</p>
                    <p className="event-detail-card__attendee-company">{attendee.company}</p>
                  </div>
                </div>
              ))}
            </div>

            {attendees.length > 3 && (
              <button 
                className="event-detail-card__attendees-button"
                onClick={handleExpandAttendees}
              >
                Посмотреть все {attendees.length} участников
              </button>
            )}
          </div>
        )}
      </div>

      {/* Footer Actions */}
      <div className="event-detail-card__footer">
        <button 
          className="event-detail-card__action-button"
          onClick={handleShare}
        >
          Поделиться событием
        </button>
        <button 
          className="event-detail-card__action-button event-detail-card__action-button--primary"
        >
          Показать больше деталей
        </button>
      </div>
    </div>
  );
}
