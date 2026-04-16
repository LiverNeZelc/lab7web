import './App.css'
import { Header } from './components/layout/Header'
import { Footer } from './components/layout/Footer'
import { EventCard } from './components/ui/EventCard'
import { Attendee } from './components/ui/Attendee'
import { CalendarView } from './components/features/CalendarView'
import { RegistrationForm } from './components/features/RegistrationForm'
import { LocationMap } from './components/features/LocationMap'
import { EventDetailCard } from './components/features/EventDetailCard'
import { mockEvents, mockAttendees } from './data/mockData'

function App() {
  const selectedEvent = mockEvents[0];
  const eventAttendees = mockAttendees;

  // Find events at the same location as the selected event
  const eventsAtLocation = mockEvents.filter(
    event => event.location.name === selectedEvent.location.name
  );

  return (
    <div className="app">
      <Header />
      
      <div className="main-content">
        {/* Hero Section */}
        <section className="section">
          <h1 className="section-title">Откройте для себя удивительные события</h1>
          <p style={{ fontSize: '1.1rem', color: '#666', marginBottom: '2rem' }}>
            Найдите и зарегистрируйтесь на лучшие конференции, мастер-классы и встречи в вашем регионе.
          </p>
        </section>

        {/* Featured Events Grid */}
        <section className="section">
          <h2 style={{ fontSize: '1.75rem', fontWeight: '700', marginBottom: '2rem' }}>
            Предстоящие события
          </h2>
          <div className="events-grid">
            {mockEvents.map(event => (
              <EventCard 
                key={event.id} 
                event={event}
                onClick={(evt) => console.log('Event clicked:', evt.title)}
              />
            ))}
          </div>
        </section>

        {/* Calendar View Section */}
        <section className="section">
          <h2 style={{ fontSize: '1.75rem', fontWeight: '700', marginBottom: '2rem' }}>
            Календарь событий
          </h2>
          <CalendarView 
            events={mockEvents}
            onDateSelect={(date, events) => console.log('Date selected:', date, events)}
          />
        </section>

        {/* Event Detail Card Section */}
        <section className="section">
          <h2 style={{ fontSize: '1.75rem', fontWeight: '700', marginBottom: '2rem' }}>
            Детали избранного события
          </h2>
          <EventDetailCard 
            event={selectedEvent}
            attendees={eventAttendees}
          />
        </section>

        {/* Registration Form Section */}
        <section className="section">
          <h2 style={{ fontSize: '1.75rem', fontWeight: '700', marginBottom: '2rem' }}>
            Регистрация на событие
          </h2>
          <div style={{ maxWidth: '800px', margin: '0 auto' }}>
            <RegistrationForm 
              event={selectedEvent}
              onSubmit={(data) => console.log('Registration submitted:', data)}
            />
          </div>
        </section>

        {/* Location Map Section */}
        <section className="section">
          <h2 style={{ fontSize: '1.75rem', fontWeight: '700', marginBottom: '2rem' }}>
            Место проведения события
          </h2>
          <LocationMap 
            location={selectedEvent.location}
            events={eventsAtLocation}
          />
        </section>

        {/* Attendees Section */}
        <section className="section">
          <h2 style={{ fontSize: '1.75rem', fontWeight: '700', marginBottom: '2rem' }}>
            Зарегистрированные участники
          </h2>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '2rem'
          }}>
            {mockAttendees.map(attendee => (
              <Attendee 
                key={attendee.id}
                attendee={attendee}
                compact={false}
              />
            ))}
          </div>
        </section>

        {/* Compact Attendees Section */}
        <section className="section">
          <h2 style={{ fontSize: '1.75rem', fontWeight: '700', marginBottom: '2rem' }}>
            Лучшие участники
          </h2>
          <div style={{
            display: 'flex',
            gap: '1rem',
            justifyContent: 'center',
            flexWrap: 'wrap',
            padding: '2rem',
            backgroundColor: 'white',
            borderRadius: '0.75rem',
            boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
          }}>
            {mockAttendees.slice(0, 5).map(attendee => (
              <div key={attendee.id} style={{ width: '80px', height: '80px' }}>
                <Attendee 
                  attendee={attendee}
                  compact={true}
                />
              </div>
            ))}
          </div>
        </section>
      </div>

      <Footer />
    </div>
  )
}

export default App
