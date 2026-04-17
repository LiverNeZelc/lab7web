# Практическое руководство: Отладка EventManager с примерами

## Быстрый старт

### 1. Запустить тесты и просмотреть покрытие

```bash
# Терминал 1: Запустить тесты в режиме наблюдения
npm run test:watch

# Терминал 2: Запустить dev сервер
npm run dev

# Генерировать отчет о покрытии
npm run test:coverage
# Откройте: coverage/lcov-report/index.html
```

## Сценарии отладки

### Сценарий 1: Отладка валидации формы

**Проблема**: формуля не валидирует email корректно

**Шаг за шагом**:

1. Откройте DevTools (F12) -> Console
2. Натипуйте в Console:

```javascript
// Проверьте функцию валидации
import { validateRegistrationForm } from './src/utils/eventUtils.js';

const testData = {
  name: 'Иван',
  email: 'invalid-email',  // Невалидный email
  tickets: 1,
  agreeToTerms: true
};

const result = validateRegistrationForm(testData);
console.table(result);
// Видите ошибку в result.errors.email
```

3. Откройте Sources -> найдите eventUtils.js
4. Установите breakpoint на строку с isValidEmail()
5. Введите корректный и некорректный emails
6. Пройдите пошагово через функцию

**Улучшение**: Добавьте в компонент логирование

```jsx
import { logValidationErrors } from '../utils/debugTools';

export function RegistrationForm({ event, onSubmit }) {
  const handleSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const data = {
      name: formData.get('name'),
      email: formData.get('email'),
      // ...
    };

    const validation = validateRegistrationForm(data);
    logValidationErrors(validation.errors);  // Логирует ошибки

    if (onSubmit && validation.isValid) {
      onSubmit(data);
    }
  };
}
```

### Сценарий 2: Отладка производительности календаря

**Проблема**: календарь медленно отрисовывается

**Решение**:

1. Откройте DevTools -> Performance
2. Нажмите круг для записи
3. Выполните действие в календаре (выберите месяц)
4. Остановите запись
5. Найдите длинные полосы в Flame Chart

**Логирование производительности**:

```jsx
import { logPerformanceMetrics } from '../utils/debugTools';

export function CalendarView({ events, onDateSelect }) {
  const start = performance.now();
  
  // Рендер календаря
  const calendar = generateCalendarDays();
  
  const end = performance.now();
  logPerformanceMetrics('CalendarView', start, end);

  return (
    <div className="calendar-view">
      {calendar}
    </div>
  );
}
```

### Сценарий 3: Отладка прав доступа компонентов

**Проблема**: не понятно какие props получает компонент

**Решение**: использоваться React DevTools

1. Откройте DevTools -> Components
2. Найдите компонент EventCard в дереве
3. Выберите компонент
4. Откройте Console и натипуйте: `$r.props`
5. Смотрите все props компонента

**Или добавьте логирование**:

```jsx
export function EventCard({ event, onClick }) {
  // Логируйте props при первой загрузке
  useEffect(() => {
    console.group('EventCard props');
    console.log('event:', event);
    console.log('onClick:', onClick);
    console.groupEnd();
  }, []);
}
```

### Сценарий 4: Отладка загрузки ресурсов

**Проблема**: изображения события загружаются медленно

**Решение**:

1. Откройте DevTools -> Network
2. Перезагрузите страницу
3. Отфильтруйте только Img (Images)
4. Смотрите:
   - Размер каждого изображения
   - Время загрузки
   - Кэширование

**Оптимизация**:

```jsx
// ДО: большое изображение
<img src={event.image} alt="Event" />

// ПОСЛЕ: оптимизированное
<img
  src={event.image}
  alt="Event"
  width={500}
  height={300}
  loading="lazy"
/>
```

### Сценарий 5: Отладка доступности

**Проблема**: давайте проверим доступность сайта

**Решение**:

1. DevTools -> Lighthouse
2. Выберите Accessibility
3. Нажмите Analyze
4. Прочитайте рекомендации

**Примеры проблем и исправлений**:

```jsx
// Проблема 1: Отсутствует alt текст
// ДО:
<img src={event.image} />

// ПОСЛЕ:
<img src={event.image} alt="React конференция 2026" />

// Проблема 2: Плохие цвета контраста
// ДО:
<span style={{ color: '#aaa', background: '#fff' }}>Текст</span>

// ПОСЛЕ:
<span style={{ color: '#333', background: '#fff' }}>Текст</span>

// Проблема 3: Кнопка без доступного имени
// ДО:
<button>▻</button>

// ПОСЛЕ:
<button aria-label="Показать подробности">▻</button>
```

## Интерактивные примеры в консоли

### Пример 1: Анализ всех событий

```javascript
// Откройте Console и натипуйте:
import { logAllEvents } from './src/utils/debugTools.js';

// Предполагая что mockEvents доступны
logAllEvents(mockEvents);

// Это выведет таблицу со всеми событиями
```

### Пример 2: Проверка доступности места

```javascript
import { checkAvailability } from './src/utils/eventUtils.js';

// Проверка события которое 80% заполнено
const result = checkAvailability(160, 200);

console.log(result);
// {
//   isAvailable: true,
//   availableSeats: 40,
//   occupancyPercent: 80,
//   isFull: false
// }
```

### Пример 3: Статистика событий

```javascript
import { logEventStatistics } from './src/utils/debugTools.js';

logEventStatistics(mockEvents);
// Вывели статистику в красивом виде
```

## Полезные Console команды

### Фильтрация логов

```javascript
// Только ошибки
console.error('Это ошибка');

// Предупреждения
console.warn('Это предупреждение');

// Информация
console.info('Это информация');

// Отладка
console.debug('Это отладка');
```

### Таймеры производительности

```javascript
console.time('load');
// Какой-то код
console.timeEnd('load');
// Вывод: load: 123ms
```

### Счетчики

```javascript
// Сколько раз была вызвана функция
console.count('handleDateSelect');
console.count('handleDateSelect');
console.count('handleDateSelect');
// Вывод:
// handleDateSelect: 1
// handleDateSelect: 2
// handleDateSelect: 3
```

## Тестирование компонентов вручную

### Тест 1: Проверить что EventCard показывает все информацию

```javascript
// npm run test:watch
// Тест уже написан в EventCard.test.js

describe('EventCard компонент', () => {
  test('должен отрисовать название события', () => {
    render(<EventCard event={mockEvent} onClick={() => {}} />);
    expect(screen.getByText('React Конференция 2026')).toBeInTheDocument();
  });
});
```

### Тест 2: Проверить валидацию формы

```javascript
import { validateRegistrationForm } from '../eventUtils';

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
  });
});
```

## Метрики производительности для целевых значений

| Метрика | Хорошо | Средне | Плохо |
|---------|--------|--------|-------|
| FCP | <1.8s | 1.8-3s | >3s |
| LCP | <2.5s | 2.5-4s | >4s |
| CLS | <0.1 | 0.1-0.25 | >0.25 |
| TTI | <3.8s | 3.8-7.3s | >7.3s |

## Чек-лист перед deploy

- [ ] Все тесты проходят: `npm test`
- [ ] Покрытие достаточно: `npm run test:coverage`
- [ ] Нет ошибок в Console
- [ ] Lighthouse Performance > 90
- [ ] Lighthouse Accessibility > 90
- [ ] Network запросы минимизированы
- [ ] Изображения оптимизированы

## Ссылки на ресурсы

- [Jest API](https://jestjs.io/docs/api)
- [React Testing Library Queries](https://testing-library.com/docs/react-testing-library/queries)
- [Chrome DevTools Tips](https://developer.chrome.com/docs/devtools/tips/)
- [Web Vitals](https://web.dev/vitals/)
