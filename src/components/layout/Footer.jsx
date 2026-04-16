// Footer Component - main footer layout
export function Footer() {
  const handleFooterLink = (section, link) => {
    console.log(`Clicked: ${section} > ${link}`);
  };

  const handleSocialClick = (platform) => {
    console.log('Social media clicked:', platform);
  };

  return (
    <footer className="footer">
      <div className="footer__container">
        <div className="footer__grid">
          {/* About Section */}
          <div className="footer__section">
            <h3 className="footer__section-title">О EventManager</h3>
            <ul className="footer__links">
              <li>
                <button 
                  className="footer__link"
                  onClick={() => handleFooterLink('About', 'About Us')}
                >
                  О нас
                </button>
              </li>
              <li>
                <button 
                  className="footer__link"
                  onClick={() => handleFooterLink('About', 'How It Works')}
                >
                  Как это работает
                </button>
              </li>
              <li>
                <button 
                  className="footer__link"
                  onClick={() => handleFooterLink('About', 'Blog')}
                >
                  Блог
                </button>
              </li>
              <li>
                <button 
                  className="footer__link"
                  onClick={() => handleFooterLink('About', 'Press')}
                >
                  Пресс-релизы
                </button>
              </li>
            </ul>
          </div>

          {/* For Organizers */}
          <div className="footer__section">
            <h3 className="footer__section-title">Для организаторов</h3>
            <ul className="footer__links">
              <li>
                <button 
                  className="footer__link"
                  onClick={() => handleFooterLink('Organizers', 'Create Event')}
                >
                  Создать событие
                </button>
              </li>
              <li>
                <button 
                  className="footer__link"
                  onClick={() => handleFooterLink('Organizers', 'Pricing')}
                >
                  Тарифы
                </button>
              </li>
              <li>
                <button 
                  className="footer__link"
                  onClick={() => handleFooterLink('Organizers', 'Organizer Tools')}
                >
                  Инструменты организатора
                </button>
              </li>
              <li>
                <button 
                  className="footer__link"
                  onClick={() => handleFooterLink('Organizers', 'Marketing')}
                >
                  Маркетинг
                </button>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div className="footer__section">
            <h3 className="footer__section-title">Поддержка</h3>
            <ul className="footer__links">
              <li>
                <button 
                  className="footer__link"
                  onClick={() => handleFooterLink('Support', 'Help Center')}
                >
                  Справочный центр
                </button>
              </li>
              <li>
                <button 
                  className="footer__link"
                  onClick={() => handleFooterLink('Support', 'Contact Us')}
                >
                  Свяжитесь с нами
                </button>
              </li>
              <li>
                <button 
                  className="footer__link"
                  onClick={() => handleFooterLink('Support', 'Community')}
                >
                  Сообщество
                </button>
              </li>
              <li>
                <button 
                  className="footer__link"
                  onClick={() => handleFooterLink('Support', 'FAQs')}
                >
                  Часто задаваемые вопросы
                </button>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div className="footer__section">
            <h3 className="footer__section-title">Правовая информация</h3>
            <ul className="footer__links">
              <li>
                <button 
                  className="footer__link"
                  onClick={() => handleFooterLink('Legal', 'Privacy Policy')}
                >
                  Политика конфиденциальности
                </button>
              </li>
              <li>
                <button 
                  className="footer__link"
                  onClick={() => handleFooterLink('Legal', 'Terms of Service')}
                >
                  Условия обслуживания
                </button>
              </li>
              <li>
                <button 
                  className="footer__link"
                  onClick={() => handleFooterLink('Legal', 'Cookie Policy')}
                >
                  Политика использования файлов cookie
                </button>
              </li>
              <li>
                <button 
                  className="footer__link"
                  onClick={() => handleFooterLink('Legal', 'Accessibility')}
                >
                  Доступность
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="footer__bottom">
          <div className="footer__copyright">
            <p>&copy; 2026 EventManager. Все права защищены.</p>
          </div>

          <div className="footer__social">
            <button 
              className="footer__social-link"
              onClick={() => handleSocialClick('Twitter')}
              title="Twitter"
            >
              X
            </button>
            <button 
              className="footer__social-link"
              onClick={() => handleSocialClick('Facebook')}
              title="Facebook"
            >
              f
            </button>
            <button 
              className="footer__social-link"
              onClick={() => handleSocialClick('Instagram')}
              title="Instagram"
            >
              ◉
            </button>
            <button 
              className="footer__social-link"
              onClick={() => handleSocialClick('LinkedIn')}
              title="LinkedIn"
            >
              in
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
