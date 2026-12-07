import { SPONSORS } from "../data/sponsors";

export default function SponsorsSection() {
  return (
    <section id="sponsors" className="sponsors-section">
      <div className="sponsors-section__container">
        <div className="sponsors-section__header">
          <div className="sponsors-section__content">
            <span className="sponsors-section__eyebrow">Partner</span>
          </div>
          <h2 className="sponsors-section__title">I nostri sponsor</h2>
        </div>

        <div className="sponsors-grid">
          {SPONSORS.map((sponsor) => (
            <a
              key={sponsor.id}
              href={sponsor.href}
              target="_blank"
              rel="noopener noreferrer"
              className="sponsor-item"
              aria-label={`Visita il sito di ${sponsor.name}`}
              title={sponsor.name}
            >
              <img
                src={sponsor.logo}
                alt={sponsor.name}
                className="sponsor-item__logo"
                loading="lazy"
              />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
