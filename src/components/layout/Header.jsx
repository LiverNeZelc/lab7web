// Header Component - main navigation layout
export function Header() {
  const handleLogo = () => {
    console.log('Home clicked');
  };

  const handleNavClick = (item) => {
    console.log('Navigation clicked:', item);
  };

  const handleSearch = (e) => {
    e.preventDefault();
    console.log('Search submitted');
  };

  return (
    <header className="header">
      <div className="header__container">
        <div className="header__logo">
          <button 
            className="header__logo-button"
            onClick={handleLogo}
          >
            <span className="header__logo-icon">•</span>
            <span className="header__logo-text">EventManager</span>
          </button>
        </div>

        <nav className="header__nav">
          <button 
            className="header__nav-link"
            onClick={() => handleNavClick('Events')}
          >
            События
          </button>
          <button 
            className="header__nav-link"
            onClick={() => handleNavClick('Calendar')}
          >
            Календарь
          </button>
          <button 
            className="header__nav-link"
            onClick={() => handleNavClick('My Registrations')}
          >
            Мои регистрации
          </button>
          <button 
            className="header__nav-link"
            onClick={() => handleNavClick('About')}
          >
            О нас
          </button>
        </nav>

        <form className="header__search-form" onSubmit={handleSearch}>
          <div className="header__search-input-wrapper">
            <input
              type="text"
              className="header__search-input"
              placeholder="Поиск событий..."
              onChange={(e) => console.log('Search input:', e.target.value)}
            />
            <button
              type="submit"
              className="header__search-button"
            >
              {'>'}
            </button>
          </div>
        </form>

        <div className="header__actions">
          <button 
            className="header__button header__button--secondary"
            onClick={() => handleNavClick('Login')}
          >
            Вход
          </button>
          <button 
            className="header__button header__button--primary"
            onClick={() => handleNavClick('Sign Up')}
          >
            Регистрация
          </button>
        </div>
      </div>
    </header>
  );
}
