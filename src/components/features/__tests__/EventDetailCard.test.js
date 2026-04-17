import React from 'react';
import { render, screen } from '@testing-library/react';
import { EventDetailCard } from '../EventDetailCard';

describe('EventDetailCard компонент', () => {
  const mockEvent = {
    id: 1,
    title: 'React Конференция 2026',
    date: '2026-05-15',
    time: '09:00',
    endTime: '18:00',
    description: 'Годовая конференция для React разработчиков',
    category: 'Conference',
    location: {
      name: 'Конференц-центр',
      address: '123 Tech Boulevard',
    },
    price: 299,
    capacity: 1200,
    attendees: 856,
    speakers: ['Dan Abramov', 'Kent C. Dodds'],
    tags: ['Frontend', 'JavaScript'],
  };

  const mockAttendees = [
    {
      id: 1,
      name: 'Иван Иванов',
      company: 'TechCorp',
      email: 'ivan@example.com',
      avatar: 'https://example.com/avatar1.jpg',
    },
    {
      id: 2,
      name: 'Петр Петров',
      company: 'DevCompany',
      email: 'petr@example.com',
      avatar: 'https://example.com/avatar2.jpg',
    },
  ];

  test('должен отрисовать название события', () => {
    render(<EventDetailCard event={mockEvent} attendees={mockAttendees} />);
    expect(screen.getByText('React Конференция 2026')).toBeInTheDocument();
  });

  test('должен отрисовать описание события', () => {
    render(<EventDetailCard event={mockEvent} attendees={mockAttendees} />);
    expect(screen.getByText('Годовая конференция для React разработчиков')).toBeInTheDocument();
  });

  test('должен отрисовать категорию события', () => {
    render(<EventDetailCard event={mockEvent} attendees={mockAttendees} />);
    expect(screen.getByText('Conference')).toBeInTheDocument();
  });

  test('должен отрисовать информацию о дате и времени', () => {
    render(<EventDetailCard event={mockEvent} attendees={mockAttendees} />);
    expect(screen.getByText('2026-05-15')).toBeInTheDocument();
    expect(screen.getByText('09:00 - 18:00')).toBeInTheDocument();
  });

  test('должен отрисовать информацию о месте', () => {
    render(<EventDetailCard event={mockEvent} attendees={mockAttendees} />);
    expect(screen.getByText('Конференц-центр')).toBeInTheDocument();
  });

  test('должен отрисовать цену события', () => {
    render(<EventDetailCard event={mockEvent} attendees={mockAttendees} />);
    expect(screen.getByText('$299')).toBeInTheDocument();
  });

  test('должен отрисовать статус выступающих', () => {
    render(<EventDetailCard event={mockEvent} attendees={mockAttendees} />);
    expect(screen.getByText('Выступающие')).toBeInTheDocument();
  });

  test('должен отрисовать выступающих', () => {
    render(<EventDetailCard event={mockEvent} attendees={mockAttendees} />);
    expect(screen.getByText('Dan Abramov')).toBeInTheDocument();
    expect(screen.getByText('Kent C. Dodds')).toBeInTheDocument();
  });

  test('должен отрисовать статус регистрации', () => {
    render(<EventDetailCard event={mockEvent} attendees={mockAttendees} />);
    expect(screen.getByText('Статус регистрации')).toBeInTheDocument();
  });

  test('должен отрисовать количество участников', () => {
    render(<EventDetailCard event={mockEvent} attendees={mockAttendees} />);
    expect(screen.getByText('856/1200')).toBeInTheDocument();
  });

  test('должен отрисовать процент заполненности', () => {
    render(<EventDetailCard event={mockEvent} attendees={mockAttendees} />);
    expect(screen.getByText('71% заполнено')).toBeInTheDocument();
  });

  test('должен отрисовать количество свободных мест', () => {
    render(<EventDetailCard event={mockEvent} attendees={mockAttendees} />);
    expect(screen.getByText('344 мест свободно')).toBeInTheDocument();
  });

  test('должен отрисовать раздел с участниками если они есть', () => {
    render(<EventDetailCard event={mockEvent} attendees={mockAttendees} />);
    expect(screen.getByText('Зарегистрированные участники')).toBeInTheDocument();
  });

  test('должен отрисовать количество участников', () => {
    render(<EventDetailCard event={mockEvent} attendees={mockAttendees} />);
    expect(screen.getByText('2')).toBeInTheDocument();
  });

  test('должен отрисовать кнопки действий', () => {
    render(<EventDetailCard event={mockEvent} attendees={mockAttendees} />);
    expect(screen.getByText('Поделиться событием')).toBeInTheDocument();
    expect(screen.getByText('Показать больше деталей')).toBeInTheDocument();
  });

  test('должен работать без участников', () => {
    render(<EventDetailCard event={mockEvent} attendees={[]} />);
    expect(screen.getByText('React Конференция 2026')).toBeInTheDocument();
  });
});
