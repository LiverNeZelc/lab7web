import {
  formatEventDate,
  formatEventTime,
  checkAvailability,
  isPastEvent,
  daysUntilEvent,
  formatEventInfo,
  isValidEmail,
  validateRegistrationForm,
} from '../eventUtils';

describe('eventUtils - Утилиты для работы с событиями', () => {
  describe('formatEventDate', () => {
    test('должен корректно форматировать дату', () => {
      const result = formatEventDate('2026-05-15');
      expect(result).toBe('15 мая 2026');
    });

    test('должен форматировать разные даты', () => {
      expect(formatEventDate('2026-01-01')).toBe('1 января 2026');
      expect(formatEventDate('2026-12-31')).toBe('31 декабря 2026');
    });

    test('должен выбросить ошибку при пустой строке', () => {
      expect(() => formatEventDate('')).toThrow('Date string is required');
    });

    test('должен выбросить ошибку при null', () => {
      expect(() => formatEventDate(null)).toThrow('Date string is required');
    });

    test('должен выбросить ошибку при невалидной дате', () => {
      expect(() => formatEventDate('invalid-date')).toThrow('Invalid date format');
    });
  });

  describe('formatEventTime', () => {
    test('должен корректно форматировать время', () => {
      const result = formatEventTime('09:00');
      expect(result).toBe('09:00');
    });

    test('должен работать с разным временем', () => {
      expect(formatEventTime('14:30')).toBe('14:30');
      expect(formatEventTime('23:59')).toBe('23:59');
    });

    test('должен выбросить ошибку при пустой строке', () => {
      expect(() => formatEventTime('')).toThrow('Time string is required');
    });

    test('должен выбросить ошибку при невалидном формате', () => {
      expect(() => formatEventTime('9:0')).toThrow('Invalid time format');
      expect(() => formatEventTime('25:00')).toThrow('Invalid time format');
    });
  });

  describe('checkAvailability', () => {
    test('должен вычислить доступность для полного события', () => {
      const result = checkAvailability(0, 100);
      expect(result.isAvailable).toBe(true);
      expect(result.availableSeats).toBe(100);
      expect(result.occupancyPercent).toBe(0);
      expect(result.isFull).toBe(false);
    });

    test('должен вычислить доступность для полупрезвычного события', () => {
      const result = checkAvailability(50, 100);
      expect(result.isAvailable).toBe(true);
      expect(result.availableSeats).toBe(50);
      expect(result.occupancyPercent).toBe(50);
      expect(result.isFull).toBe(false);
    });

    test('должен определить полное событие', () => {
      const result = checkAvailability(100, 100);
      expect(result.isAvailable).toBe(false);
      expect(result.availableSeats).toBe(0);
      expect(result.occupancyPercent).toBe(100);
      expect(result.isFull).toBe(true);
    });

    test('должен выбросить ошибку при некорректных параметрах', () => {
      expect(() => checkAvailability('100', 100)).toThrow(
        'Attendees and capacity must be numbers'
      );
      expect(() => checkAvailability(100, '100')).toThrow(
        'Attendees and capacity must be numbers'
      );
    });

    test('должен выбросить ошибку при отрицательных числах', () => {
      expect(() => checkAvailability(-1, 100)).toThrow(
        'Attendees and capacity must be non-negative'
      );
      expect(() => checkAvailability(100, -10)).toThrow(
        'Attendees and capacity must be non-negative'
      );
    });

    test('должен выбросить ошибку когда участников больше вместимости', () => {
      expect(() => checkAvailability(150, 100)).toThrow(
        'Attendees cannot exceed capacity'
      );
    });
  });

  describe('isPastEvent', () => {
    test('должен определить прошлое событие', () => {
      const pastDate = new Date();
      pastDate.setDate(pastDate.getDate() - 1);
      const pastDateString = pastDate.toISOString().split('T')[0];

      const result = isPastEvent(pastDateString);
      expect(result).toBe(true);
    });

    test('должен определить будущее событие', () => {
      const futureDate = new Date();
      futureDate.setDate(futureDate.getDate() + 1);
      const futureDateString = futureDate.toISOString().split('T')[0];

      const result = isPastEvent(futureDateString);
      expect(result).toBe(false);
    });

    test('должен выбросить ошибку при пустой дате', () => {
      expect(() => isPastEvent('')).toThrow('Event date is required');
      expect(() => isPastEvent(null)).toThrow('Event date is required');
    });
  });

  describe('daysUntilEvent', () => {
    test('должен вернуть отрицательное число для прошлого события', () => {
      const pastDate = new Date();
      pastDate.setDate(pastDate.getDate() - 5);
      const pastDateString = pastDate.toISOString().split('T')[0];

      const result = daysUntilEvent(pastDateString);
      expect(result).toBeLessThan(0);
    });

    test('должен выбросить ошибку при пустой дате', () => {
      expect(() => daysUntilEvent(null)).toThrow('Event date is required');
    });
  });

  describe('formatEventInfo', () => {
    test('должен форматировать информацию о событии', () => {
      const event = {
        date: '2026-05-15',
        time: '09:00',
        title: 'Конференция',
      };

      const result = formatEventInfo(event);
      expect(result).toContain('15 мая 2026');
      expect(result).toContain('09:00');
    });

    test('должен выбросить ошибку при отсутствии даты', () => {
      const event = {
        time: '09:00',
        title: 'Конференция',
      };

      expect(() => formatEventInfo(event)).toThrow();
    });
  });

  describe('isValidEmail', () => {
    test('должен валидировать корректный email', () => {
      expect(isValidEmail('test@example.com')).toBe(true);
      expect(isValidEmail('user.name@company.co.uk')).toBe(true);
    });

    test('должен отклониь невалидный email', () => {
      expect(isValidEmail('invalid.email')).toBe(false);
      expect(isValidEmail('no@domain')).toBe(false);
      expect(isValidEmail('@example.com')).toBe(false);
    });

    test('должен вернуть false для non-string', () => {
      expect(isValidEmail(123)).toBe(false);
      expect(isValidEmail(null)).toBe(false);
      expect(isValidEmail(undefined)).toBe(false);
    });
  });

  describe('validateRegistrationForm', () => {
    test('должен валидировать корректную форму', () => {
      const formData = {
        name: 'Иван Иванов',
        email: 'ivan@example.com',
        tickets: 1,
        agreeToTerms: true,
      };

      const result = validateRegistrationForm(formData);
      expect(result.isValid).toBe(true);
      expect(Object.keys(result.errors)).toHaveLength(0);
    });

    test('должен отклонить форму без имени', () => {
      const formData = {
        name: '',
        email: 'ivan@example.com',
        tickets: 1,
        agreeToTerms: true,
      };

      const result = validateRegistrationForm(formData);
      expect(result.isValid).toBe(false);
      expect(result.errors.name).toBeDefined();
    });

    test('должен отклонить форму с невалидным email', () => {
      const formData = {
        name: 'Иван Иванов',
        email: 'invalid-email',
        tickets: 1,
        agreeToTerms: true,
      };

      const result = validateRegistrationForm(formData);
      expect(result.isValid).toBe(false);
      expect(result.errors.email).toBeDefined();
    });

    test('должен отклонить форму с неправильным числом билетов', () => {
      const formData = {
        name: 'Иван Иванов',
        email: 'ivan@example.com',
        tickets: 15,
        agreeToTerms: true,
      };

      const result = validateRegistrationForm(formData);
      expect(result.isValid).toBe(false);
      expect(result.errors.tickets).toBeDefined();
    });

    test('должен отклонить форму без согласия на условия', () => {
      const formData = {
        name: 'Иван Иванов',
        email: 'ivan@example.com',
        tickets: 1,
        agreeToTerms: false,
      };

      const result = validateRegistrationForm(formData);
      expect(result.isValid).toBe(false);
      expect(result.errors.agreeToTerms).toBeDefined();
    });

    test('должен вернуть все ошибки одновременно', () => {
      const formData = {
        name: '',
        email: 'invalid',
        tickets: 50,
        agreeToTerms: false,
      };

      const result = validateRegistrationForm(formData);
      expect(result.isValid).toBe(false);
      expect(Object.keys(result.errors).length).toBeGreaterThan(1);
    });
  });
});
