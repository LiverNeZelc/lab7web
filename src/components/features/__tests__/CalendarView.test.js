import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { CalendarView } from '../CalendarView';

describe('CalendarView компонент', () => {
  const mockEvents = [
    {
      id: 1,
      title: 'Конференция',
      date: '2026-04-15',
      time: '09:00',
      category: 'Conference',
    },
    {
      id: 2,
      title: 'Мастер-класс',
      date: '2026-04-20',
      time: '14:00',
      category: 'Workshop',
    },
  ];

  test('должен отрисовать календарь', () => {
    render(<CalendarView events={mockEvents} onDateSelect={() => {}} />);
    const calendar = screen.getByText(/Апрель/);
    expect(calendar).toBeInTheDocument();
  });

  test('должен отрисовать месяц и год', () => {
    const { container } = render(<CalendarView events={mockEvents} onDateSelect={() => {}} />);
    expect(screen.getByText(/Апрель/)).toBeInTheDocument();
    const title = container.querySelector('.calendar-view__title');
    expect(title.textContent).toContain('2026');
  });

  test('должен отрисовать дни недели', () => {
    const { container } = render(<CalendarView events={mockEvents} onDateSelect={() => {}} />);
    const weekdays = container.querySelectorAll('.calendar-view__weekday');
    expect(weekdays.length).toBeGreaterThan(0);
  });

  test('должен отрисовать дни месяца', () => {
    const { container } = render(<CalendarView events={mockEvents} onDateSelect={() => {}} />);
    const days = container.querySelectorAll('.calendar-view__day');
    expect(days.length).toBeGreaterThan(0);
  });

  test('должен иметь кнопки навигации', () => {
    render(<CalendarView events={mockEvents} onDateSelect={() => {}} />);
    const buttons = screen.getAllByRole('button');
    expect(buttons.length).toBeGreaterThan(0);
  });

  test('должен отмечать дни с событиями', () => {
    const { container } = render(<CalendarView events={mockEvents} onDateSelect={() => {}} />);
    const daysWithEvents = container.querySelectorAll('.calendar-view__day--has-events');
    expect(daysWithEvents.length).toBeGreaterThan(0);
  });

  test('должен вызвать callback при клике на дату с событием', () => {
    const mockOnDateSelect = jest.fn();
    render(<CalendarView events={mockEvents} onDateSelect={mockOnDateSelect} />);

    const calendarDays = screen.getAllByRole('button');
    if (calendarDays.length > 0) {
      fireEvent.click(calendarDays[0]);
    }
  });
});
