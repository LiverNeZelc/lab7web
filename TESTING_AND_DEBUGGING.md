# Полное руководство по тестированию и отладке EventManager

## Содержание
1. Unit-тестирование
2. Инструменты разработчика (DevTools)
3. Анализ производительности
4. Lighthouse аудит
5. Покрытие тестами

---

## 1. Unit-тестирование

### Запуск тестов

```bash
# Запустить все тесты один раз
npm test

# Запустить тесты в режиме наблюдения (watch mode)
npm run test:watch

# Запустить тесты с отчетом о покрытии
npm run test:coverage
```

### Структура тестов

```
src/
├── utils/
│   ├── eventUtils.js          # Утилиты для работы с событиями
│   ├── debugTools.js           # Инструменты отладки
│   └── __tests__/
│       └── eventUtils.test.js  # Тесты утилит (70% покрытие)
│
└── components/
    ├── ui/
    │   ├── EventCard.jsx
    │   ├── Attendee.jsx
    │   └── __tests__/
    │       ├── EventCard.test.js
    │       └── Attendee.test.js
    │
    └── features/
        ├── CalendarView.jsx
        ├── RegistrationForm.jsx
        ├── EventDetailCard.jsx
        └── __tests__/
            ├── CalendarView.test.js
            ├── RegistrationForm.test.js
            └── EventDetailCard.test.js
```

### Примеры тестов

#### Тестирование чистых функций

```javascript
describe('formatEventDate', () => {
  test('должен корректно форматировать дату', () => {
    const result = formatEventDate('2026-05-15');
    expect(result).toBe('15 мая 2026');
  });

  test('должен выбросить ошибку при невалидной дате', () => {
    expect(() => formatEventDate('invalid-date')).toThrow('Invalid date format');
  });
});
```

#### Тестирование компонентов

```javascript
describe('EventCard компонент', () => {
  test('должен отрисовать название события', () => {
    render(<EventCard event={mockEvent} onClick={() => {}} />);
    expect(screen.getByText('React Конференция 2026')).toBeInTheDocument();
  });

  test('должен вызвать callback при клике', () => {
    const mockClick = jest.fn();
    render(<EventCard event={mockEvent} onClick={mockClick} />);
    fireEvent.click(screen.getByText('Зарегистрироваться'));
    expect(mockClick).toHaveBeenCalled();
  });
});
```

### Цели покрытия

- **Утилиты (utils/)**: минимум 70%
- **Компоненты**: минимум 60%
- **Общее**: минимум 50%

---

## 2. Инструменты разработчика (DevTools)

### 2.1 Console Tab

Используется для логирования и отладки в реальном времени.

#### Основные функции логирования

```javascript
import { 
  logEventDetails, 
  logAllEvents, 
  logValidationErrors 
} from './utils/debugTools';

// Логирование деталей события
logEventDetails(event);

// Логирование всех событий в таблице
logAllEvents(mockEvents);

// Логирование ошибок валидации
logValidationErrors(errors);
```

#### Примеры команд в Console

```javascript
// Таблица с событиями
console.table(mockEvents.map(e => ({
  Название: e.title,
  Дата: e.date,
  Город: e.location.name,
  Цена: `$${e.price}`
})));

// Структурирован логирование
console.group('Детали события');
console.log('Название:', event.title);
console.log('Дата:', event.date);
console.table(event.location);
console.groupEnd();

// Пошаговая отладка
console.trace();
```

### 2.2 Sources Tab

Для пошаговой отладки и установки breakpoints.

#### Как использовать:

1. Откройте DevTools (F12)
2. Перейдите на вкладку Sources
3. Найдите файл: `src/components/features/RegistrationForm.jsx`
4. Нажмите на номер строки чтобы установить breakpoint
5. Перезагрузите страницу или выполните действие
6. Используйте кнопки управления:
   - Step Over (F10): следующая строка
   - Step Into (F11): вход в функцию
   - Step Out (Shift+F11): выход из функции
   - Continue (F8): продолжить выполнение

#### Пример: отладка валидации формы

```javascript
// Установите breakpoint на строке:
const result = validateRegistrationForm(formData);

// В Console смотрите значения:
formData
result.isValid
result.errors
```

### 2.3 Network Tab

Анализ загрузки ресурсов и сетевых запросов.

#### Что смотреть:

1. **Статусы ответов**
   - 200: успешно
   - 404: не найдено
   - 500: ошибка сервера

2. **Время загрузки**
   - Time: общее время загрузки
   - Latency: задержка сети
   - Waiting: ожидание ответа сервера

3. **Размер ресурсов**
   - Size: размер файла
   - Transferred: передано после сжатия (gzip)

#### Оптимизация загрузки

```javascript
// Проверяйте в Network tab:
// 1. Какие файлы загружаются
// 2. Размеры файлов (особенно изображения)
// 3. Время загрузки каждого ресурса

// Совет: откройте Network -> Throttling -> Slow 3G
// чтобы проверить производительность на медленной сети
```

### 2.4 Performance Tab

Запись и анализ производительности приложения.

#### Как использовать:

1. Откройте DevTools
2. Перейдите на Performance
3. Нажмите круг для начала записи
4. Выполните действие (например, выберите дату в календаре)
5. Остановите запись (нажмите тот же круг)
6. Проанализируйте результаты

#### Метрики:

- **FCP (First Contentful Paint)**: время появления первого контента
- **LCP (Largest Contentful Paint)**: время загрузки самого большого элемента
- **CLS (Cumulative Layout Shift)**: сдвиги layout при загрузке
- **TTI (Time to Interactive)**: время когда приложение становится интерактивным

#### Оптимизация:

```javascript
// Пример оптимизации календаря:
// В Performance tab записывайте открытие календаря
// Ищите длинные полосы (долгие операции)
// Оптимизируйте компоненты которые занимают больше 16ms
```

### 2.5 React Developer Tools

Расширение для браузера для отладки React компонентов.

#### Установка:

- Chrome: React Developer Tools от Facebook
- Firefox: React DevTools от Facebook

#### Использование:

1. Откройте DevTools (F12)
2. Перейдите на Components или Profiler
3. Просмотрите иерархию компонентов
4. Выберите компонент в дереве
5. В Console смотрите $r для доступа к компоненту

#### Пример отладки:

```javascript
// В Components tab:
// 1. Выберите компонент EventCard
// 2. Смотрите props
// 3. Смотрите rendered by (какой parent компонент)
// 4. В Console типните: $r.props
```

---

## 3. Анализ производительности

### 3.1 Логирование производительности

```javascript
import { measureComponentLoad, logPerformanceMetrics } from './utils/debugTools';

// Измерение времени загрузки компонента
const start = performance.now();
renderComponent();
const end = performance.now();

logPerformanceMetrics('EventCard', start, end);
```

### 3.2 Профилирование React компонентов

Используйте React DevTools Profiler:

1. Откройте DevTools -> Profiler
2. Нажмите record
3. Взаимодействуйте с приложением
4. Остановите запись
5. Анализируйте какие компоненты занимают больше времени

### 3.3 Анализ непокрытого кода

```bash
npm run test:coverage
# открыть coverage/lcov-report/index.html
```

Файлы покрытия показывают:
- Зеленый: покрытостранные
- Красный: непокрытые строки
- Желтый: частично покрытые условия

---

## 4. Lighthouse Аудит

### Запуск Lighthouse

1. Откройте DevTools (F12)
2. Перейдите на Lighthouse
3. Выберите:
   - Performance
   - Accessibility
   - Best Practices
   - SEO
4. Нажмите "Analyze page load"
5. Дождитесь результатов

### Интерпретация результатов

#### Performance (Производительность)

- **90-100**: отлично
- **50-89**: среднее
- **0-49**: плохо

**Метрики:**
- FCP: первый контент видим
- LCP: самый большой элемент загружен
- CLS: стабильность layout
- FID: задержка первого взаимодействия
- TTFB: время до первого байта

#### Accessibility (Доступность)

Проверяет:
- Контрастность цветов
- Атрибуты alt для изображений
- ARIA разметка
- Навигация клавиатурой

#### Best Practices

Проверяет:
- HTTPS
- Отсутствие древних API
- Консоль без ошибок
- Безопасность

#### SEO

Проверяет:
- Meta тэги
- Mobile friendly
- Структурированные данные
- Ссылки

### Рекомендации по улучшению

```javascript
// Пример: оптимизация изображений
// Lighthouse предлагает: "Image elements do not have explicit width and height"

// ДО:
<img src={event.image} alt="Event" />

// ПОСЛЕ:
<img 
  src={event.image} 
  alt="Event"
  width={500}
  height={300}
  loading="lazy"
/>
```

---

## 5. Анализ отчета о покрытии

### Просмотр отчета

```bash
npm run test:coverage
# Откройте: coverage/lcov-report/index.html
```

### Интерпретация метрик

- **Statements**: % выполненных строк кода
- **Branches**: % выполненных условных ветвей (if/else)
- **Functions**: % вызванных функций
- **Lines**: % выполненных строк

### Пример анализа

```
Файл: src/utils/eventUtils.js
Покрытие: 85%

Покрытые функции:
✓ formatEventDate
✓ formatEventTime
✓ checkAvailability

Непокрытые случаи:
✗ formatEventDate при пустой строке (граничный случай)
✗ checkAvailability при отрицательной вместимости
```

### Целевые значения

```javascript
// jest.config.js
coverageThreshold: {
  global: {
    branches: 50,
    functions: 50,
    lines: 50,
    statements: 50,
  },
  './src/utils/': {
    branches: 70,     // Утилиты: 70%
    functions: 70,
    lines: 70,
    statements: 70,
  },
  './src/components/': {
    branches: 40,     // Компоненты: 60% (более мягко)
    functions: 40,
    lines: 40,
    statements: 40,
  },
}
```

---

## 6. Workflow отладки

### Paso 1: Локализация проблемы

```javascript
// Добавить логирование в критичных местах
import { logEventTrace } from './utils/debugTools';

function handleDateSelect(date) {
  logEventTrace(date, 'Date selected');
  // остальной код
}
```

### Paso 2: Установить breakpoint

1. Откройте Sources
2. Найдите строку где проблема
3. Нажмите на номер строки
4. Перезагрузите страницу
5. Проверьте значения переменных в Scope

### Paso 3: Выполнить пошагово

Используйте F10/F11 для пошагового выполнения

### Paso 4: Проверить исправление

```bash
# Напишите тест для проблемы
npm run test:watch
# Проверьте что тест падает
# Исправьте код
# Проверьте что тест проходит
```

### Paso 5: Проверить производительность

```bash
npm run test:coverage
# Проверьте что покрытие не упало
```

---

## 7. Основные команды

```bash
# Тестирование
npm test                    # Запустить все тесты
npm run test:watch         # Тесты в режиме наблюдения
npm run test:coverage      # Отчет о покрытии

# Разработка
npm run dev                # Start Vite dev server
npm run build             # Build for production

# Отладка
# DevTools начнут работать автоматически при F12
```

---

## 8. Чек-лист отладки

- [ ] Проверен Console на наличие ошибок
- [ ] Установлены breakpoints в критичных местах
- [ ] Профилирован код с React DevTools
- [ ] Запущены тесты и покрытие приемлемо
- [ ] Запущен Lighthouse и исправлены проблемы
- [ ] Проверена производительность на слабой сети

---

## 9. Полезные ссылки

- [Jest документация](https://jestjs.io/)
- [React Testing Library](https://testing-library.com/react)
- [Chrome DevTools](https://developer.chrome.com/docs/devtools/)
- [React DevTools](https://react.dev/learn/react-developer-tools)
- [Web.dev Performance](https://web.dev/performance/)
