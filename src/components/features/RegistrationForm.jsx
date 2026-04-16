// RegistrationForm Component - event registration form
export function RegistrationForm({ event, onSubmit }) {
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted for event:', event.title);
    
    // Get form data
    const formData = new FormData(e.target);
    const data = {
      name: formData.get('name'),
      email: formData.get('email'),
      company: formData.get('company'),
      tickets: formData.get('tickets'),
      dietaryRestrictions: formData.get('dietary'),
      agreeToTerms: formData.get('terms')
    };
    
    console.log('Registration data:', data);
    
    if (onSubmit) {
      onSubmit(data);
    }
  };

  const handleInputChange = (e) => {
    console.log(`Field ${e.target.name} changed to: ${e.target.value}`);
  };

  const ticketOptions = Array.from({ length: 10 }, (_, i) => i + 1);

  return (
    <form className="registration-form" onSubmit={handleSubmit}>
      <div className="registration-form__header">
        <h3 className="registration-form__title">Регистрация на событие</h3>
        <p className="registration-form__event-name">{event.title}</p>
      </div>

      <div className="registration-form__body">
        {/* Personal Information */}
        <fieldset className="registration-form__fieldset">
          <legend className="registration-form__legend">Личная информация</legend>
          
          <div className="registration-form__group">
            <label htmlFor="name" className="registration-form__label">
              Полное имя *
            </label>
            <input
              type="text"
              id="name"
              name="name"
              className="registration-form__input"
              placeholder="Иван Иванов"
              required
              onChange={handleInputChange}
            />
          </div>

          <div className="registration-form__group">
            <label htmlFor="email" className="registration-form__label">
              Адрес эл. почты *
            </label>
            <input
              type="email"
              id="email"
              name="email"
              className="registration-form__input"
              placeholder="ivan@example.com"
              required
              onChange={handleInputChange}
            />
          </div>

          <div className="registration-form__group">
            <label htmlFor="company" className="registration-form__label">
              Компания
            </label>
            <input
              type="text"
              id="company"
              name="company"
              className="registration-form__input"
              placeholder="Ваша компания"
              onChange={handleInputChange}
            />
          </div>
        </fieldset>

        {/* Registration Details */}
        <fieldset className="registration-form__fieldset">
          <legend className="registration-form__legend">Детали регистрации</legend>
          
          <div className="registration-form__group">
            <label htmlFor="tickets" className="registration-form__label">
              Количество билетов *
            </label>
            <select
              id="tickets"
              name="tickets"
              className="registration-form__select"
              defaultValue="1"
              required
              onChange={handleInputChange}
            >
              {ticketOptions.map(num => (
                <option key={num} value={num}>
                  {num} билет{num > 1 ? 'ов' : ''}
                </option>
              ))}
            </select>
            <span className="registration-form__helper-text">
              Цена за билет: ${event.price}
            </span>
          </div>

          <div className="registration-form__group">
            <label htmlFor="dietary" className="registration-form__label">
              Ограничения в питании
            </label>
            <select
              id="dietary"
              name="dietary"
              className="registration-form__select"
              onChange={handleInputChange}
            >
              <option value="">Нет</option>
              <option value="vegetarian">Вегетарианец</option>
              <option value="vegan">Веган</option>
              <option value="gluten-free">Без глютена</option>
              <option value="other">Другое</option>
            </select>
          </div>
        </fieldset>

        {/* Event Information Card */}
        <div className="registration-form__event-info">
          <h4 className="registration-form__event-info-title">Информация о событии</h4>
          <div className="registration-form__event-info-row">
            <span className="registration-form__event-info-label">Дата:</span>
            <span className="registration-form__event-info-value">{event.date}</span>
          </div>
          <div className="registration-form__event-info-row">
            <span className="registration-form__event-info-label">Время:</span>
            <span className="registration-form__event-info-value">{event.time} - {event.endTime}</span>
          </div>
          <div className="registration-form__event-info-row">
            <span className="registration-form__event-info-label">Место:</span>
            <span className="registration-form__event-info-value">{event.location.name}</span>
          </div>
          <div className="registration-form__event-info-row registration-form__event-info-row--total">
            <span className="registration-form__event-info-label">Итого:</span>
            <span className="registration-form__event-info-value registration-form__event-info-value--total">
              ${event.price}
            </span>
          </div>
        </div>

        {/* Terms & Conditions */}
        <fieldset className="registration-form__fieldset">
          <div className="registration-form__group registration-form__group--checkbox">
            <input
              type="checkbox"
              id="terms"
              name="terms"
              className="registration-form__checkbox"
              required
              onChange={handleInputChange}
            />
            <label htmlFor="terms" className="registration-form__checkbox-label">
              Я согласен с условиями обслуживания *
            </label>
          </div>

          <div className="registration-form__group registration-form__group--checkbox">
            <input
              type="checkbox"
              id="newsletter"
              name="newsletter"
              className="registration-form__checkbox"
              onChange={handleInputChange}
            />
            <label htmlFor="newsletter" className="registration-form__checkbox-label">
              Держите меня в курсе события новостей
            </label>
          </div>
        </fieldset>
      </div>

      <div className="registration-form__footer">
        <button
          type="submit"
          className="registration-form__submit-button"
        >
          Завершить регистрацию
        </button>
        <p className="registration-form__footer-text">
          Письмо с подтверждением будет отправлено на ваш адрес электронной почты
        </p>
      </div>
    </form>
  );
}
