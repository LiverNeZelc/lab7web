// LocationMap Component - displays event location
export function LocationMap({ location, events = [] }) {
  const handleGetDirections = () => {
    console.log('Get directions for:', location.name);
    const mapsUrl = `https://maps.google.com/?q=${location.coordinates.lat},${location.coordinates.lng}`;
    window.open(mapsUrl, '_blank');
  };

  const handleViewOnMap = () => {
    console.log('View on map:', location.address);
  };

  const handleShare = () => {
    console.log('Share location:', location.name);
  };

  return (
    <div className="location-map">
      <div className="location-map__header">
        <h3 className="location-map__title">Место проведения</h3>
      </div>

      <div className="location-map__content">
        {/* Map Preview */}
        <div className="location-map__map-container">
          <div className="location-map__map-placeholder">
            <div className="location-map__map-content">
              <div className="location-map__map-pin">•</div>
              <p className="location-map__map-text">{location.name}</p>
              <p className="location-map__map-coordinates">
                {location.coordinates.lat.toFixed(4)}, {location.coordinates.lng.toFixed(4)}
              </p>
            </div>
          </div>
        </div>

        {/* Location Details */}
        <div className="location-map__details">
          <div className="location-map__info-card">
            <div className="location-map__info-row">
              <span className="location-map__info-icon">•</span>
              <div className="location-map__info-content">
                <p className="location-map__info-label">Место</p>
                <p className="location-map__info-value">{location.name}</p>
              </div>
            </div>

            <div className="location-map__info-row">
              <span className="location-map__info-icon">■</span>
              <div className="location-map__info-content">
                <p className="location-map__info-label">Адрес</p>
                <p className="location-map__info-value">{location.address}</p>
              </div>
            </div>

            <div className="location-map__info-row">
              <span className="location-map__info-icon">◆</span>
              <div className="location-map__info-content">
                <p className="location-map__info-label">Вместимость</p>
                <p className="location-map__info-value">{location.capacity} человек</p>
              </div>
            </div>

            {events.length > 0 && (
              <div className="location-map__info-row">
                <span className="location-map__info-icon">+</span>
                <div className="location-map__info-content">
                  <p className="location-map__info-label">События в этом месте</p>
                  <p className="location-map__info-value">{events.length} событий</p>
                </div>
              </div>
            )}
          </div>

          {/* Upcoming Events at Location */}
          {events.length > 0 && (
            <div className="location-map__events">
              <h4 className="location-map__events-title">Предстоящие события здесь</h4>
              <div className="location-map__events-list">
                {events.map(event => (
                  <div key={event.id} className="location-map__event-item">
                    <div className="location-map__event-date">{event.date}</div>
                    <div className="location-map__event-name">{event.title}</div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Actions */}
      <div className="location-map__actions">
        <button 
          className="location-map__button location-map__button--primary"
          onClick={handleGetDirections}
        >
          Проложить маршрут
        </button>
        <button 
          className="location-map__button"
          onClick={handleViewOnMap}
        >
          Показать на карте
        </button>
        <button 
          className="location-map__button"
          onClick={handleShare}
        >
          Поделиться
        </button>
      </div>
    </div>
  );
}
