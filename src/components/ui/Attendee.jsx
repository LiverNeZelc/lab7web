// Attendee Component - displays attendee information
export function Attendee({ attendee, compact = false }) {
  const handleViewProfile = () => {
    console.log('View profile:', attendee.name);
  };

  if (compact) {
    return (
      <div className="attendee-compact">
        <img 
          src={attendee.avatar} 
          alt={attendee.name}
          className="attendee-compact__avatar"
          title={attendee.name}
        />
      </div>
    );
  }

  return (
    <div className="attendee">
      <div className="attendee__header">
        <img 
          src={attendee.avatar} 
          alt={attendee.name}
          className="attendee__avatar"
        />
        <div className="attendee__info">
          <h4 className="attendee__name">{attendee.name}</h4>
          <p className="attendee__company">{attendee.company}</p>
        </div>
      </div>
      
      <div className="attendee__details">
        <div className="attendee__email">
          <span className="attendee__label">Почта</span>
          <a href={`mailto:${attendee.email}`} className="attendee__email-link">
            {attendee.email}
          </a>
        </div>
        
        <div className="attendee__tickets">
          <span className="attendee__label">Билеты</span>
          <span className="attendee__value">{attendee.tickets}</span>
        </div>

        <div className="attendee__registered">
          <span className="attendee__label">Зарегистрирован</span>
          <span className="attendee__value">{attendee.registeredDate}</span>
        </div>
      </div>

      <button 
        className="attendee__button"
        onClick={handleViewProfile}
      >
        Посмотреть профиль
      </button>
    </div>
  );
}
