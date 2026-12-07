import { BEACH_CONTACTS } from "../data/contacts";

function PinIcon() {
  return (
    <svg
      className="contact-card__icon"
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}

function ClockIcon() {
  return (
    <svg
      className="contact-card__icon"
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="10" />
      <polyline points="12 6 12 12 16 14" />
    </svg>
  );
}

function PhoneIcon() {
  return (
    <svg
      className="contact-card__icon"
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  );
}

export default function ContactsSection() {
  return (
    <section id="contatti" className="contacts-section">
      <div className="contacts-section__container">
        <div className="contacts-section__header">
          <div className="contacts-section__content">
            <span className="contacts-section__eyebrow">Contatti e orari</span>
            <h2 className="contacts-section__title">Dove trovarci</h2>
            <p className="contacts-section__subtitle">
              Indirizzi, stagionalità e numeri diretti di ogni spiaggia.
            </p>
          </div>
        </div>

        <div className="contacts-grid">
          {BEACH_CONTACTS.map((beach) => (
            <article key={beach.id} className="contact-card">
              <div className="contact-card__top">
                <h3 className="contact-card__name">{beach.name}</h3>
                <p className="contact-card__location">{beach.location}</p>
              </div>

              <div className="contact-card__block">
                <span className="contact-card__label">
                  <PinIcon />
                  Dove
                </span>
                <p className="contact-card__value">{beach.address}</p>
              </div>

              <div className="contact-card__block">
                <span className="contact-card__label">
                  <ClockIcon />
                  Orari
                </span>
                <ul className="contact-card__hours">
                  {beach.hours.map((item) => (
                    <li key={item.period} className="contact-card__hour-row">
                      <span className="contact-card__period">
                        {item.period}
                      </span>
                      <strong className="contact-card__schedule">
                        {item.schedule}
                      </strong>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="contact-card__block contact-card__block--phone">
                <span className="contact-card__label">
                  <PhoneIcon />
                  Telefono
                </span>
                {beach.phoneHref ? (
                  <a href={beach.phoneHref} className="contact-card__phone">
                    Chiama {beach.phoneDisplay}
                  </a>
                ) : (
                  <span className="contact-card__value">
                    {beach.phoneDisplay}
                  </span>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
