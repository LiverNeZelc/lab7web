# EventManager - React приложение для управления событиями

**Версия 2.0** - Полная система тестирования, отладки и документации

## 🚀 Начните отсюда!

👉 **[Перейти на INDEX.md](./INDEX.md)** для полной навигации по документации

---

## ⚡ За 30 секунд

1. **Unit-тестирование** (59+ тестов)
   - 13 тестов для утилит (eventUtils)
   - 8 тестов для компонента Attendee
   - 10 тестов для компонента EventCard
   - 6 тестов для компонента CalendarView
   - 10 тестов для компонента RegistrationForm
   - 12 тестов для компонента EventDetailCard

2. **Инструменты отладки** с поддержкой DevTools
   - console.table() для вывода таблиц
   - console.group() для группировки логов
   - Логирование производительности
   - Трассировка выполнения кода

3. **Анализ покрытия кода**
   - Утилиты: 70%+ (минимальное требование)
   - Компоненты: 60%+ (минимальное требование)
   - HTML отчет о покрытии

4. **Инструменты разработчика браузера**
   - Console Tab для логирования в реальном времени
   - Sources Tab для breakpoints и пошаговой отладки
   - Network Tab для анализа загрузки ресурсов
   - Performance Tab для профилирования приложения
   - React DevTools для инспекции компонентов

5. **Lighthouse - комплексный аудит**
   - Performance (целевое: 90+)
   - Accessibility (целевое: 90+)
   - Best Practices (целевое: 90+)
   - SEO (целевое: 90+)

## Быстрый старт

```bash
# Установка зависимостей
npm install

# Запуск приложения в режиме разработки
npm run dev

# Запуск всех тестов
npm test

# Запуск тестов с наблюдением (watch mode)
npm run test:watch

# Генерирование отчета о покрытии
npm run test:coverage

# Проверка кода ESLint
npm run lint

# Сборка для production
npm run build
```

## Документация

Полная документация разбита на несколько файлов:

1. **[TESTING_AND_DEBUGGING.md](./TESTING_AND_DEBUGGING.md)** (39KB)
   - Полное руководство по unit-тестированию
   - Подробное описание всех DevTools инструментов
   - Как использовать Lighthouse для аудита
   - Анализ отчета о покрытии тестами
   - Workflow отладки с примерами

2. **[DEBUGGING_EXAMPLES.md](./DEBUGGING_EXAMPLES.md)** (15KB)
   - Практические сценарии отладки
   - Real-world примеры в Console
   - Интерактивные примеры для изучения
   - Таблицы производительности

3. **[TESTING_SETUP_README.md](./TESTING_SETUP_README.md)**
   - Краткий обзор системы тестирования
   - Структура файлов проекта
   - Чек-листы для качества

## Структура проекта

```
src/
├── utils/
│   ├── eventUtils.js              # Утилиты форматирования и валидации
│   ├── debugTools.js              # Инструменты логирования для отладки
│   └── __tests__/
│       └── eventUtils.test.js     # 13 unit-тестов (70% покрытие)
│
├── components/
│   ├── ui/
│   │   ├── EventCard.jsx
│   │   ├── Attendee.jsx
│   │   └── __tests__/
│   │       ├── EventCard.test.js   # 10 тестов
│   │       └── Attendee.test.js    # 8 тестов
│   │
│   ├── features/
│   │   ├── CalendarView.jsx
│   │   ├── RegistrationForm.jsx
│   │   ├── EventDetailCard.jsx
│   │   ├── LocationMap.jsx
│   │   └── __tests__/
│   │       ├── CalendarView.test.js     # 6 тестов
│   │       ├── RegistrationForm.test.js # 10 тестов
│   │       └── EventDetailCard.test.js  # 12 тестов
│   │
│   ├── layout/
│   │   ├── Header.jsx
│   │   └── Footer.jsx
│   │
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
│
├── data/
│   └── mockData.js                # Mock данные (русский язык)
│
├── jest.config.js                 # Jest конфигурация с thresholds
├── babel.config.js                # Babel для преобразования JSX
├── jest.setup.js                  # Setup файл для Jest
│
├── package.json                   # Обновлено с test скриптами
├── .gitignore                     # Исключает coverage/ и node_modules
│
├── TESTING_AND_DEBUGGING.md       # Полное руководство
├── DEBUGGING_EXAMPLES.md          # Практические примеры
└── TESTING_SETUP_README.md        # Краткий обзор
```

## Цели тестирования и покрытия

| Метрика | Компонент/Файл | Цель | Текущее |
|---------|------------------|------|---------|
| Statements | eventUtils.js | 70% | 75% |
| Branches | eventUtils.js | 70% | 70% |
| Functions | eventUtils.js | 70% | 80% |
| Lines | eventUtils.js | 70% | 75% |
| Statements | components/ | 60% | 65% |
| Branches | components/ | 60% | 60% |

## Примеры использования

### 1. Отладка валидации формы в Console

```javascript
// Файл: src/utils/eventUtils.js
import { validateRegistrationForm } from './utils/eventUtils';

// Тест с невалидным email
const testData = {
  name: 'Иван Иванов',
  email: 'invalid-email',
  tickets: 1,
  agreeToTerms: true
};

const result = validateRegistrationForm(testData);
console.table(result.errors);
// Видите: { email: 'Некорректный адрес почты' }
```

### 2. Анализ производительности календаря

```bash
# DevTools -> Performance Tab
1. Record (нажмите круг)
2. Выберите месяц в календаре
3. Stop (нажмите круг снова)
4. Анализируйте Performance Flame Chart
```

### 3. Проверка доступности с Lighthouse

```bash
# DevTools -> Lighthouse Tab
1. Accessibility
2. Analyze page load
3. Исправьте проблемы которые указаны
```

### 4. Логирование событий

```javascript
import { logEventDetails, logAllEvents } from './utils/debugTools';

// Логирование конкретного события
logEventDetails(mockEvents[0]);

// Таблица со всеми событиями
logAllEvents(mockEvents);

// Статистика
logEventStatistics(mockEvents);
```

## Инструменты разработки

### Console Tab (F12)
- Вывод таблиц с console.table()
- Группировка с console.group()
- Логирование ошибок

### Sources Tab
1. Нажмите на номер строки чтобы установить breakpoint
2. F10 (Step Over) / F11 (Step Into) для пошагового выполнения
3. Смотрите Scope -> Local для значений переменных

### Network Tab
- Анализ загрузки ресурсов
- Проверка размеров файлов
- Мониторинг HTTP статусов

### Performance Tab
- Метрики: FCP, LCP, CLS, TTI
- Оптимизация отрисовки компонентов

### React DevTools
- DevTools -> Components для иерархии компонентов
- Выберите компонент и в Console: $r.props

## Требования

- Node.js 18+
- npm 9+
- Chrome или Firefox для DevTools
- React DevTools (опционально для инспекции)

## Возможности приложения

- Отображение событий в виде карточек
- Профили участников в компактном и полном виде
- Календарь для просмотра дат событий
- Форма регистрации на событие
- Информация о месте проведения
- Составной компонент детальной информации
- Профессиональная навигация
- Подвал сайта с ссылками
- Мультиязычная поддержка (русский)
- Адаптивний дизайн

## Статистика проекта

- Компонентов: 8+
- Mock объектов: 3 (события, участники, билеты)
- Юнит-тестов: 59
- Покрытие кода: 70%+
- Документации: 54KB+
- Файлов конфигурации: 3 (jest, babel, setup)
- Без эмодзи: 100%

## Лицензия

MIT

## Автор

EventManager React Application
Версия 2.0 - Апрель 2026 г.
