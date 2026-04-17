import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { EventCard } from '../EventCard';

describe('EventCard компонент', () => {
  const mockEvent = {
    id: 1,
    title: 'React Конференция 2026',
    date: '2026-05-15',
    time: '09:00',
    description: 'Годовая конференция для React разработчиков',
    category: 'Conference',
    location: {
      name: 'Конференц-центр',
      address: '123 Tech Boulevard, San Francisco, CA',
      coordinates: { lat: 37.7749, lng: -122.4194 },
      capacity: 1200,
    },
    price: 299,
    image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=500&h=300&fit=crop',
    attendees: 856,
    capacity: 1200,
    speakers: ['Dan Abramov', 'Kent C. Dodds', 'Sarah Drasner'],
    tags: ['Frontend', 'JavaScript', 'Web Development'],
  };

  test('должен отрисовать название события', () => {
    render(<EventCard event={mockEvent} onClick={() => {}} />);
    expect(screen.getByText('React Конференция 2026')).toBeInTheDocument();
  });

  test('должен отрисовать описание события', () => {
    render(<EventCard event={mockEvent} onClick={() => {}} />);
    expect(screen.getByText('Годовая конференция для React разработчиков')).toBeInTheDocument();
  });

  test('должен отрисовать дату события', () => {
    render(<EventCard event={mockEvent} onClick={() => {}} />);
    expect(screen.getByText('2026-05-15')).toBeInTheDocument();
  });

  test('должен отрисовать время события', () => {
    render(<EventCard event={mockEvent} onClick={() => {}} />);
    expect(screen.getByText('09:00')).toBeInTheDocument();
  });

  test('должен отрисовать категорию события', () => {
    render(<EventCard event={mockEvent} onClick={() => {}} />);
    expect(screen.getByText('Conference')).toBeInTheDocument();
  });

  test('должен отрисовать место проведения', () => {
    render(<EventCard event={mockEvent} onClick={() => {}} />);
    expect(screen.getByText('Конференц-центр')).toBeInTheDocument();
  });

  test('должен отрисовать цену события', () => {
    render(<EventCard event={mockEvent} onClick={() => {}} />);
    expect(screen.getByText('$299')).toBeInTheDocument();
  });

  test('должен отрисовать количество свободных мест', () => {
    render(<EventCard event={mockEvent} onClick={() => {}} />);
    expect(screen.getByText('344 мест свободно')).toBeInTheDocument();
  });

  test('должен вызвать callback при клике на кнопку регистрации', () => {
    const mockClick = jest.fn();
    render(<EventCard event={mockEvent} onClick={mockClick} />);

    const button = screen.getByRole('button');
    fireEvent.click(button);

    expect(mockClick).toHaveBeenCalledWith(mockEvent);
  });

  test('должен показать "Нет билетов" для полного события', () => {
    const soldOutEvent = {
      ...mockEvent,
      attendees: 1200,
    };

    render(<EventCard event={soldOutEvent} onClick={() => {}} />);
    const buttons = screen.getAllByText('Нет билетов');
    expect(buttons.length).toBeGreaterThan(0);
  });

  test('должен отключить кнопку для полного события', () => {
    const soldOutEvent = {
      ...mockEvent,
      attendees: 1200,
    };

    render(<EventCard event={soldOutEvent} onClick={() => {}} />);
    const button = screen.getByRole('button');
    expect(button).toBeDisabled();
  });

  test('должен показать "Бесплатно" для бесплатного события', () => {
    const freeEvent = {
      ...mockEvent,
      price: 0,
    };

    render(<EventCard event={freeEvent} onClick={() => {}} />);
    expect(screen.getByText('Бесплатно')).toBeInTheDocument();
  });
});
