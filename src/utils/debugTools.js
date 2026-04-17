// Инструменты для отладки и логирования

// Логирование структурированных данных о событии
export function logEventDetails(event) {
  console.group(`Событие: ${event.title}`);
  console.table({
    'ID события': event.id,
    'Название': event.title,
    'Дата': event.date,
    'Время': event.time,
    'Место': event.location.name,
    'Адрес': event.location.address,
    'Вместимость': event.capacity,
    'Зарегистрировано': event.attendees,
    'Цена': `$${event.price}`,
    'Категория': event.category,
  });
  console.groupEnd();
}

// Логирование данных всех событий в таблице
export function logAllEvents(events) {
  console.group('Все события');
  console.table(
    events.map((event) => ({
      'ID': event.id,
      'Название': event.title,
      'Дата': event.date,
      'Свободно мест': event.capacity - event.attendees,
      'Заполненность': `${Math.round((event.attendees / event.capacity) * 100)}%`,
      'Категория': event.category,
    }))
  );
  console.groupEnd();
}

// Логирование информации об участнике
export function logAttendeeInfo(attendee) {
  console.group(`Участник: ${attendee.name}`);
  console.log(`Имя: ${attendee.name}`);
  console.log(`Компания: ${attendee.company}`);
  console.log(`Email: ${attendee.email}`);
  console.log(`Билеты: ${attendee.tickets}`);
  console.log(`Дата регистрации: ${attendee.registeredDate}`);
  console.log(`Аватар: ${attendee.avatar}`);
  console.groupEnd();
}

// Логирование ошибок валидации формы
export function logValidationErrors(errors) {
  if (Object.keys(errors).length === 0) {
    console.log('Форма прошла валидацию без ошибок');
    return;
  }

  console.group('Ошибки валидации');
  Object.entries(errors).forEach(([field, error]) => {
    console.warn(`${field}: ${error}`);
  });
  console.groupEnd();
}

// Логирование метрик производительности календаря
export function logPerformanceMetrics(componentName, startTime, endTime) {
  const duration = endTime - startTime;
  console.group(`Метрики производительности: ${componentName}`);
  console.log(`Время отрисовки: ${duration.toFixed(2)}ms`);
  console.log(`Временная метка начала: ${new Date(startTime).toISOString()}`);
  console.log(`Временная метка конца: ${new Date(endTime).toISOString()}`);
  console.groupEnd();
}

// Логирование информации о календаре
export function logCalendarInfo(year, month, daysCount, eventsCount) {
  console.group('Информация календаря');
  console.table({
    'Год': year,
    'Месяц': month,
    'Дней в месяце': daysCount,
    'События': eventsCount,
  });
  console.groupEnd();
}

// Логирование трассировки пути (для отладки навигации)
export function logEventTrace(event, action) {
  console.group(`Действие: ${action}`);
  console.log(`Расширение объекта события:`, event);
  console.trace();
  console.groupEnd();
}

// Логирование времени загрузки компонента
export function measureComponentLoad(componentName, callback) {
  const startTime = performance.now();
  const result = callback();
  const endTime = performance.now();

  console.log(
    `Компонент ${componentName} загружен за ${(endTime - startTime).toFixed(2)}ms`
  );

  return result;
}

// Логирование информации о регистрации
export function logRegistrationFlow(step, data) {
  console.group(`Шаг регистрации: ${step}`);
  console.log('Данные:', data);
  console.log('Временная метка:', new Date().toISOString());
  console.groupEnd();
}

// Логирование статистики событий
export function logEventStatistics(events) {
  console.group('Статистика событий');

  const stats = {
    'Всего событий': events.length,
    'Свободных мест всего': events.reduce(
      (sum, e) => sum + (e.capacity - e.attendees),
      0
    ),
    'Средняя заполненность': 
      events.reduce((sum, e) => sum + (e.attendees / e.capacity), 0) / events.length * 100,
    'Самое доступное событие': events.reduce((prev, current) =>
      current.capacity - current.attendees > prev.capacity - prev.attendees ? current : prev
    ).title,
    'Самое полное событие': events.reduce((prev, current) =>
      current.attendees / current.capacity > prev.attendees / prev.capacity ? current : prev
    ).title,
  };

  console.table(stats);
  console.groupEnd();
}
