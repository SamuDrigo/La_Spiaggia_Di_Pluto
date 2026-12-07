import Logo from './Logo';

const DEFAULT_COLUMNS = [
  {
    title: 'Navigazione',
    links: [
      { label: 'Home', href: '/' },
      { label: 'Le Spiagge', href: '#spiagge' },
      { label: 'Chi Siamo', href: '#chi-siamo' },
      { label: 'Contatti', href: '#contatti' },
    ],
  },
  {
    title: 'Informazioni',
    links: [
      { label: 'Regolamento', href: '#regolamento' },
      { label: 'Orari e Apertura', href: '#contatti' },
      { label: 'Sponsors', href: '#sponsors' },
    ],
  },
];

export default function Footer({
  brandName = 'La Spiaggia di Pluto',
  description = 'Spiagge attrezzate e accoglienti per godervi una giornata in spiaggia con i vostri amici a quattro zampe.',
  columns = DEFAULT_COLUMNS,
  contacts = [],
  className = '',
}) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className={`footer ${className}`.trim()}>
      <div className="footer__container">
        <div className="footer__brand">
          <Logo className="footer__logo" imgClassName="footer__logo-img" />
          {description && <p className="footer__description">{description}</p>}
        </div>

        <div className="footer__columns">
          {columns.map((col) => (
            <div key={col.title} className="footer__column">
              <h3 className="footer__title">{col.title}</h3>
              <ul className="footer__links">
                {col.links.map((link) => (
                  <li key={link.href} className="footer__item">
                    <a href={link.href} className="footer__link">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {contacts.length > 0 && (
            <div className="footer__column">
              <h3 className="footer__title">Contatti</h3>
              <ul className="footer__links">
                {contacts.map((item) => (
                  <li key={item.label} className="footer__item">
                    {item.href ? (
                      <a href={item.href} className="footer__link">
                        {item.label}
                      </a>
                    ) : (
                      <span className="footer__text">{item.label}</span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>

      <div className="footer__bottom">
        <p className="footer__copyright">
          © {currentYear} {brandName}. Tutti i diritti riservati.
        </p>
      </div>
    </footer>
  );
}