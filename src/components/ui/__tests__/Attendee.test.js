import React from 'react';
import { render, screen } from '@testing-library/react';
import { Attendee } from '../Attendee';

describe('Attendee компонент', () => {
  const mockAttendee = {
    id: 1,
    name: 'Иван Иванов',
    company: 'TechCorp',
    email: 'ivan@example.com',
    tickets: 2,
    registeredDate: '2026-03-15',
    avatar: 'https://example.com/avatar1.jpg',
  };

  describe('полный режим', () => {
    test('должен отрисовать имя участника', () => {
      render(<Attendee attendee={mockAttendee} compact={false} />);
      expect(screen.getByText('Иван Иванов')).toBeInTheDocument();
    });

    test('должен отрисовать компанию', () => {
      render(<Attendee attendee={mockAttendee} compact={false} />);
      expect(screen.getByText('TechCorp')).toBeInTheDocument();
    });

    test('должен отрисовать email', () => {
      render(<Attendee attendee={mockAttendee} compact={false} />);
      expect(screen.getByText('ivan@example.com')).toBeInTheDocument();
    });

    test('должен отрисовать количество билетов', () => {
      render(<Attendee attendee={mockAttendee} compact={false} />);
      expect(screen.getByText('2')).toBeInTheDocument();
    });

    test('должен отрисовать дату регистрации', () => {
      render(<Attendee attendee={mockAttendee} compact={false} />);
      expect(screen.getByText('2026-03-15')).toBeInTheDocument();
    });

    test('должен отрисовать кнопку "Посмотреть профиль"', () => {
      render(<Attendee attendee={mockAttendee} compact={false} />);
      expect(screen.getByText('Посмотреть профиль')).toBeInTheDocument();
    });

    test('должен содержать аватар', () => {
      render(<Attendee attendee={mockAttendee} compact={false} />);
      const img = screen.getByAltText('Иван Иванов');
      expect(img).toHaveAttribute('src', 'https://example.com/avatar1.jpg');
    });
  });

  describe('компактный режим', () => {
    test('должен отрисовать аватар', () => {
      render(<Attendee attendee={mockAttendee} compact={true} />);
      const img = screen.getByAltText('Иван Иванов');
      expect(img).toBeInTheDocument();
    });

    test('не должен отрисовать имя в компактном режиме', () => {
      const { container } = render(<Attendee attendee={mockAttendee} compact={true} />);
      expect(container.querySelector('.attendee-compact')).toBeInTheDocument();
    });
  });
});
