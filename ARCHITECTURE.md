# EventManager - Архитектура приложения

## 🏗️ Иерархия компонентов

```
App (src/App.jsx)
│
├── Header (components/layout/Header.jsx)
│   └── Navigation, Logo, Search, Auth buttons
│
├── main-content
│   ├── Hero Section (заголовок и описание)
│   │
│   ├── Events Grid Section
│   │   └── EventCard x 5
│   │       ├── Event Image
│   │       ├── Category Badge
│   │       ├── Event Title & Description
│   │       ├── Date/Time
│   │       ├── Location
│   │       ├── Tags
│   │       ├── Seats Availability Bar
│   │       ├── Price
│   │       └── Register Button (заглушка)
│   │
│   ├── Calendar Section
│   │   └── CalendarView
│   │       ├── Month Navigation
│   │       ├── Day Grid (7x6)
│   │       ├── Event Indicators
│   │       └── Legend
│   │
│   ├── Event Details Section
│   │   └── EventDetailCard (Composite)
│   │       ├── Header (gradient background)
│   │       ├── Event Info Grid (date, time, location, price)
│   │       ├── Attendance Status (progress bar)
│   │       ├── Speakers List
│   │       ├── Attendees Section
│   │       │   ├── Avatar Stack
│   │       │   └── Attendee Items
│   │       └── Action Buttons (заглушки)
│   │
│   ├── Registration Form Section
│   │   └── RegistrationForm
│   │       ├── Form Header (gradient)
│   │       ├── Personal Information Fieldset
│   │       │   ├── Full Name input
│   │       │   ├── Email input
│   │       │   └── Company input
│   │       ├── Registration Details Fieldset
│   │       │   ├── Number of Tickets select
│   │       │   └── Dietary Restrictions select
│   │       ├── Event Information Card
│   │       ├── Terms & Conditions Fieldset
│   │       │   ├── Terms checkbox
│   │       │   └── Newsletter checkbox
│   │       ├── Submit Button
│   │       └── Confirmation Text
│   │
│   ├── Location Map Section
│   │   └── LocationMap
│   │       ├── Header
│   │       ├── Map Container (gradient placeholder)
│   │       ├── Details Section
│   │       │   ├── Info Card
│   │       │   │   ├── Venue
│   │       │   │   ├── Address
│   │       │   │   ├── Capacity
│   │       │   │   └── Events Count
│   │       │   └── Events at Location
│   │       └── Action Buttons (заглушки)
│   │
│   ├── Attendees Grid Section
│   │   └── Attendee x 5 (full mode)
│   │       ├── Avatar (with border)
│   │       ├── Name & Company
│   │       ├── Details Card
│   │       │   ├── Email link
│   │       │   ├── Tickets count
│   │       │   └── Registration date
│   │       └── View Profile Button (заглушка)
│   │
│   └── Top Attendees Section
│       └── Attendee x 5 (compact mode - avatars only)
│
└── Footer (components/layout/Footer.jsx)
    ├── About Section
    ├── For Organizers Section
    ├── Support Section
    ├── Legal Section
    └── Bottom
        ├── Copyright
        └── Social Links (заглушки)
```

## 📦 Компоненты по категориям

### UI Components (Переиспользуемые базовые элементы)

```
components/ui/
├── EventCard.jsx
│   └── Показывает краткую информацию о событии
│       Props: { event, onClick? }
│       Behaviors: 
│         - Hover эффект (lift + shadow)
│         - Динамичный прогресс-бар мест
│         - Кликабельна карточка (заглушка)
│
└── Attendee.jsx
    └── Показывает информацию участника
        Props: { attendee, compact? }
        Behaviors:
          - Компактный режим (только аватар)
          - Полный режим (вся информация)
          - Email ссылка
          - View Profile (заглушка)
```

### Feature Components (Сложные функциональные компоненты)

```
components/features/
├── CalendarView.jsx
│   └── Интерактивный календарь
│       Props: { events, onDateSelect? }
│       Features:
│         - Навигация месяца (заглушка)
│         - Сетка дней (7x6)
│         - Индикаторы событий
│         - Всплывающий список событий при наведении
│         - Легенда (сегодня/событие)
│
├── RegistrationForm.jsx
│   └── Форма регистрации на событие
│       Props: { event, onSubmit? }
│       Features:
│         - 4 fieldsets (Personal, Registration, Terms)
│         - Информационная карточка события
│         - Валидация (required поля)
│         - Обработчик submit (заглушка)
│
├── LocationMap.jsx
│   └── Информация о месторасположении
│       Props: { location, events? }
│       Features:
│         - Визуальное представление карты (gradient)
│         - Информационная карточка с деталями
│         - Список других событий в этом месте
│         - Get Directions / View on Map / Share (заглушки)
│
└── EventDetailCard.jsx (Composite Component)
    └── Подробная карточка события
        Props: { event, attendees? }
        Комбинирует:
          - Все основные данные события
          - Спикеров
          - Зарегистрированных участников
        Features:
          - Gradient header
          - Progress bar занятости
          - Stack аватаров участников
          - View All Attendees (заглушка)
```

### Layout Components (Макет приложения)

```
components/layout/
├── Header.jsx
│   └── Верхняя навигационная панель
│       Features:
│         - Logo/Branding
│         - Navigation menu (Events, Calendar, My Registrations, About)
│         - Search bar
│         - Login / Sign Up buttons
│         - Sticky позиция
│         - Responsive
│
└── Footer.jsx
    └── Нижняя часть приложения
        Sections:
          - About EventManager
          - For Organizers
          - Support
          - Legal
        Features:
          - Multi-column layout
          - Copyright info
          - Social media links
          - Dark background
```

## 📊 Данные Flow

```
mockData.js
│
├── mockEvents
│   ├── id: number
│   ├── title: string
│   ├── date: string (YYYY-MM-DD)
│   ├── time: string (HH:MM)
│   ├── endTime: string (HH:MM)
│   ├── description: string
│   ├── category: string
│   ├── location: object
│   │   ├── name: string
│   │   ├── address: string
│   │   ├── coordinates: { lat, lng }
│   │   └── capacity: number
│   ├── price: number
│   ├── image: string (URL)
│   ├── attendees: number
│   ├── capacity: number
│   ├── speakers: string[]
│   └── tags: string[]
│
├── mockAttendees
│   ├── id: number
│   ├── name: string
│   ├── email: string
│   ├── company: string
│   ├── avatar: string (URL - DiceBear)
│   ├── tickets: number
│   └── registeredDate: string
│
└── mockTickets
    ├── id: string
    ├── eventId: number
    ├── attendeeId: number
    ├── type: string
    ├── purchaseDate: string
    ├── price: number
    └── status: string
```

## 🎨 Стиль и Классы (БЭМ)

### Блочная структура CSS

```
.header (блок)
├── .header__container (элемент)
├── .header__logo (элемент)
│   ├── .header__logo-button
│   ├── .header__logo-icon
│   └── .header__logo-text
├── .header__nav (элемент)
│   └── .header__nav-link
├── .header__search-form (элемент)
│   ├── .header__search-input-wrapper
│   ├── .header__search-input
│   └── .header__search-button
└── .header__actions (элемент)
    └── .header__button
        └── .header__button--primary (модификатор)

.event-card (блок)
├── .event-card__image-wrapper (элемент)
│   ├── .event-card__image
│   └── .event-card__badge (модификатор: --workshop, --meetup, etc)
├── .event-card__content
├── .event-card__title
├── .event-card__description
├── .event-card__meta
├── .event-card__location
├── .event-card__tags
├── .event-card__tag
├── .event-card__footer
├── .event-card__seats-info
├── .event-card__seats-bar
├── .event-card__price
└── .event-card__button (модификатор: --disabled)

... и так далее для каждого компонента
```

## 🔄 Обработчики событий (заглушки)

Все действия логируются в консоль через `console.log()`:

```javascript
// EventCard
- handleClick(event) -> 'Event card clicked: {title}'
- handleRegister(event) -> 'Register for event: {title}'

// Attendee
- handleViewProfile() -> 'View profile: {name}'

// CalendarView
- handleDateClick(day) -> 'Calendar date clicked: {dateStr}'
- handlePrevMonth() -> 'Previous month clicked'
- handleNextMonth() -> 'Next month clicked'

// RegistrationForm
- handleSubmit(e) -> 'Form submitted for event: {title}'
- handleInputChange(e) -> 'Field {name} changed to: {value}'

// LocationMap
- handleGetDirections() -> 'Get directions for: {location}'
- handleViewOnMap() -> 'View on map: {address}'
- handleShare() -> 'Share location: {name}'

// Header
- handleLogo() -> 'Home clicked'
- handleNavClick(item) -> 'Navigation clicked: {item}'
- handleSearch(e) -> 'Search submitted'

// Footer
- handleFooterLink(section, link) -> 'Clicked: {section} > {link}'
- handleSocialClick(platform) -> 'Social media clicked: {platform}'
```

## 💻 Технологии

- **React 19.2.4** - JavaScript library
- **Vite** - Build tool и dev server
- **CSS 3** - Стили (Grid, Flexbox, CSS Variables)
- **BEM** - CSS методология
- **JavaScript ES6+** - Modern JavaScript

## ✨ Ключевые принципы

1. **No State** - Только props и static data
2. **No Effects** - Нет lifecycle методов
3. **Reusable** - Все компоненты переиспользуемые
4. **Composable** - Компоненты комбинируются в сложные структуры
5. **Responsive** - Адаптивный дизайн
6. **Clean CSS** - БЭМ методология, чистые селекторы
7. **Professional** - Реалистичный, профессиональный дизайн
8. **Documented** - Props, Features, Behaviors описаны

---

**Всего компонентов**: 8 компонентов (Header, Footer, EventCard, Attendee, CalendarView, RegistrationForm, LocationMap, EventDetailCard)

**Линий CSS**: 1500+

**Линий JavaScript**: 500+

**Моковых объектов**: 15+ объектов данных
