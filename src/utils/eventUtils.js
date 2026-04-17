// Форматирование даты события
export function formatEventDate(dateString) {
  if (!dateString) {
    throw new Error('Date string is required');
  }

  const date = new Date(dateString);

  if (isNaN(date.getTime())) {
    throw new Error('Invalid date format');
  }

  const options = {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  };

  const formatted = date.toLocaleDateString('ru-RU', options);
  return formatted.replace(' г.', '');
}

// Форматирование времени события
export function formatEventTime(timeString) {
  if (!timeString) {
    throw new Error('Time string is required');
  }

  if (!/^\d{2}:\d{2}$/.test(timeString)) {
    throw new Error('Invalid time format');
  }

  const [hours, minutes] = timeString.split(':');

  if (hours === undefined || minutes === undefined) {
    throw new Error('Invalid time format. Expected HH:mm');
  }

  const h = parseInt(hours, 10);
  const m = parseInt(minutes, 10);

  if (isNaN(h) || isNaN(m) || h < 0 || h > 23 || m < 0 || m > 59) {
    throw new Error('Invalid time format');
  }

  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
}

// Проверка доступности события
export function checkAvailability(attendees, capacity) {
  if (typeof attendees !== 'number' || typeof capacity !== 'number') {
    throw new Error('Attendees and capacity must be numbers');
  }

  if (attendees < 0 || capacity < 0) {
    throw new Error('Attendees and capacity must be non-negative');
  }

  if (attendees > capacity) {
    throw new Error('Attendees cannot exceed capacity');
  }

  const availableSeats = capacity - attendees;
  const occupancyPercent = (attendees / capacity) * 100;

  return {
    isAvailable: availableSeats > 0,
    availableSeats,
    occupancyPercent: Math.round(occupancyPercent * 10) / 10,
    isFull: occupancyPercent === 100,
  };
}

// Проверка является ли событие в прошлом
export function isPastEvent(eventDate) {
  if (!eventDate) {
    throw new Error('Event date is required');
  }

  const today = new Date();
  const startOfToday = new Date(Date.UTC(today.getFullYear(), today.getMonth(), today.getDate()));

  const [year, month, day] = eventDate.split('-').map(Number);
  const startOfEventDate = new Date(Date.UTC(year, month - 1, day));

  return startOfEventDate < startOfToday;
}

// Вычисление дней до события
export function daysUntilEvent(eventDate) {
  if (!eventDate) {
    throw new Error('Event date is required');
  }

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const [year, month, day] = eventDate.split('-').map(Number);
  const date = new Date(year, month - 1, day, 0, 0, 0, 0);

  const timeDiff = date - today;
  const daysDiff = Math.round(timeDiff / (1000 * 3600 * 24));

  return daysDiff;
}

// Форматирование полной информации о событии
export function formatEventInfo(event) {
  if (!event || !event.date || !event.time) {
    throw new Error('Event object with date and time is required');
  }

  const formattedDate = formatEventDate(event.date);
  const formattedTime = formatEventTime(event.time);

  return `${formattedDate} в ${formattedTime}`;
}

// Проверка валидности email
export function isValidEmail(email) {
  if (typeof email !== 'string') {
    return false;
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

// Валидация формы регистрации
export function validateRegistrationForm(formData) {
  const errors = {};

  if (!formData.name || formData.name.trim().length === 0) {
    errors.name = 'Имя обязательно';
  }

  if (!isValidEmail(formData.email)) {
    errors.email = 'Некорректный адрес почты';
  }

  if (!formData.tickets || formData.tickets < 1) {
    errors.tickets = 'Количество билетов должно быть минимум 1';
  }

  if (formData.tickets > 10) {
    errors.tickets = 'Максимум 10 билетов за раз';
  }

  if (!formData.agreeToTerms) {
    errors.agreeToTerms = 'Необходимо согласиться с условиями';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}
