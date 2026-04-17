import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { RegistrationForm } from '../RegistrationForm';

describe('RegistrationForm компонент', () => {
  const mockEvent = {
    id: 1,
    title: 'React Конференция',
    date: '2026-05-15',
    time: '09:00',
    endTime: '18:00',
    location: {
      name: 'Конференц-центр',
    },
    price: 299,
    capacity: 1200,
    attendees: 856,
  };

  test('должен отрисовать форму регистрации', () => {
    render(<RegistrationForm event={mockEvent} onSubmit={() => {}} />);
    expect(screen.getByText('Регистрация на событие')).toBeInTheDocument();
  });

  test('должен отрисовать название события', () => {
    render(<RegistrationForm event={mockEvent} onSubmit={() => {}} />);
    expect(screen.getByText('React Конференция')).toBeInTheDocument();
  });

  test('должен отрисовать поле для имени', () => {
    render(<RegistrationForm event={mockEvent} onSubmit={() => {}} />);
    const nameInput = screen.getByPlaceholderText('Иван Иванов');
    expect(nameInput).toBeInTheDocument();
  });

  test('должен отрисовать поле для email', () => {
    render(<RegistrationForm event={mockEvent} onSubmit={() => {}} />);
    const emailInput = screen.getByPlaceholderText('ivan@example.com');
    expect(emailInput).toBeInTheDocument();
  });

  test('должен отрисовать поле для компании', () => {
    render(<RegistrationForm event={mockEvent} onSubmit={() => {}} />);
    const companyInput = screen.getByPlaceholderText('Ваша компания');
    expect(companyInput).toBeInTheDocument();
  });

  test('должен отрисовать выпадающий список для билетов', () => {
    render(<RegistrationForm event={mockEvent} onSubmit={() => {}} />);
    const ticketSelect = screen.getByRole('combobox', { name: /Количество билетов/i });
    expect(ticketSelect).toBeInTheDocument();
  });

  test('должен отрисовать выпадающий список для ограничений в питании', () => {
    render(<RegistrationForm event={mockEvent} onSubmit={() => {}} />);
    const dietarySelects = screen.getAllByRole('combobox');
    expect(dietarySelects.length).toBeGreaterThan(1);
  });

  test('должен отрисовать информацию о событии', () => {
    render(<RegistrationForm event={mockEvent} onSubmit={() => {}} />);
    expect(screen.getByText('Информация о событии')).toBeInTheDocument();
  });

  test('должен отрисовать цену события', () => {
    render(<RegistrationForm event={mockEvent} onSubmit={() => {}} />);
    expect(screen.getByText('$299')).toBeInTheDocument();
  });

  test('должен отрисовать кнопку отправки', () => {
    render(<RegistrationForm event={mockEvent} onSubmit={() => {}} />);
    expect(screen.getByText('Завершить регистрацию')).toBeInTheDocument();
  });

  test('должен отрисовать чекбокс для согласия с условиями', () => {
    render(<RegistrationForm event={mockEvent} onSubmit={() => {}} />);
    const checkbox = screen.getByRole('checkbox', {
      name: /Я согласен с условиями/i,
    });
    expect(checkbox).toBeInTheDocument();
  });

  test('должен позволить изменять значения полей', () => {
    render(<RegistrationForm event={mockEvent} onSubmit={() => {}} />);

    const nameInput = screen.getByPlaceholderText('Иван Иванов');
    fireEvent.change(nameInput, { target: { value: 'Новое имя' } });

    expect(nameInput.value).toBe('Новое имя');
  });

  test('должен вызвать callback при отправке формы', () => {
    const mockOnSubmit = jest.fn();
    const { container } = render(<RegistrationForm event={mockEvent} onSubmit={mockOnSubmit} />);

    const form = container.querySelector('form');
    if (form) {
      fireEvent.submit(form);
    }

    expect(mockOnSubmit).toHaveBeenCalled();
  });
});
