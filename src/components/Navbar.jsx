import Logo from './Logo';

const DEFAULT_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'Le Spiagge', href: '#spiagge' },
  { label: 'Chi Siamo', href: '#chi-siamo' },
  { label: 'Regolamento', href: '#regolamento' },
  { label: 'Contatti', href: '#contatti' },
  { label: 'Sponsors', href: '#sponsors' },
];

export default function Navbar({ links = DEFAULT_LINKS, isScrolled = false }) {
  return (
    <header className={`navbar ${isScrolled ? "navbar--scrolled" : "navbar--transparent"}`}>
      <nav className="navbar__nav" aria-label="Navigazione principale">
        <Logo className="navbar__logo" imgClassName="navbar__logo-img" />

        <ul className="navbar__links">
          {links.map((link) => (
            <li key={link.href} className="navbar__item">
              <a href={link.href} className="navbar__link">
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}