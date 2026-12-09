import { useState } from "react";
import { Link } from "react-router-dom";
import { BEACH_RULES } from "../../data/rules";

function renderFormattedText(text) {
  const parts = text.split(/(\*\*.*?\*\*)/g);

  return parts.map((part, index) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={index} className="rule-highlight">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return part;
  });
}

export default function BeachDetailTemplate({ beach }) {
  const [openAccordion, setOpenAccordion] = useState(null);

  const toggleAccordion = (key) => {
    setOpenAccordion((prev) => (prev === key ? null : key));
  };

  if (!beach) return null;

  const rulesSource = beach.rulesData || BEACH_RULES;
  const pricingSections = beach.pricing?.sections || [];
  const gridSections = pricingSections.filter((s) => s.id !== "supplements");
  const supplementSections = pricingSections.filter(
    (s) => s.id === "supplements",
  );

  return (
    <div className="beach-detail">
      {/* Hero Banner */}
      <section
        className="beach-detail__hero"
        style={{ backgroundImage: `url(${beach.heroImage})` }}
      >
        <div className="beach-detail__hero-overlay">
          <div className="beach-detail__container">
            <Link to="/#beaches" className="beach-detail__back">
              ← Torna alle spiagge
            </Link>
            <span className="beach-detail__eyebrow">{beach.location}</span>
            <h1 className="beach-detail__title">{beach.name}</h1>
            <p className="beach-detail__subtitle">{beach.subtitle}</p>
          </div>
        </div>
      </section>

      <div className="beach-detail__container beach-detail__body">
        {/* Beach seats */}
        <section
          className="beach-detail__stats"
          aria-label="Numeri della spiaggia"
        >
          {beach.stats.map((stat) => (
            <div key={stat.label} className="beach-detail__stat-card">
              <strong className="beach-detail__stat-value">{stat.value}</strong>
              <span className="beach-detail__stat-label">{stat.label}</span>
            </div>
          ))}
        </section>

        {/* Beach description */}
        <section className="beach-detail__overview">
          <div className="beach-detail__description">
            <h2>Descrizione</h2>
            {beach.description.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>

          <aside className="beach-detail__highlights">
            <h3>Punti di forza</h3>
            <ul>
              {beach.highlights.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </aside>
        </section>

        {/* Pricing */}
        {pricingSections.length > 0 && (
          <section className="beach-detail__section">
            <h2>Tariffe e prezzi</h2>

            {/* Pricing notes */}
            {beach.pricing?.notes?.length > 0 && (
              <div className="beach-pricing-notes" role="note">
                {beach.pricing.notes.map((note, index) => (
                  <p key={index}>{renderFormattedText(note)}</p>
                ))}
              </div>
            )}

            {gridSections.length > 0 && (
              <div className="beach-pricing-grid">
                {gridSections.map((group) => (
                  <article key={group.id} className="beach-pricing-card">
                    <h3 className="beach-pricing-card__title">{group.title}</h3>

                    <div className="beach-pricing-card__blocks">
                      {group.packages.map((pkg) => (
                        <div key={pkg.name} className="beach-pricing-block">
                          {group.packages.length > 1 && (
                            <h4 className="beach-pricing-block__name">
                              {pkg.name}
                            </h4>
                          )}
                          <ul className="beach-pricing-rates">
                            {pkg.rates.map((rate) => (
                              <li key={rate.label}>
                                <span>{renderFormattedText(rate.label)}</span>
                                <strong>{rate.value}</strong>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>

                    {group.extras?.length > 0 && (
                      <div className="beach-pricing-card__extras">
                        {group.extras.map((extra) => (
                          <div key={extra.name} className="beach-pricing-extra">
                            <h4 className="beach-pricing-block__name">
                              {extra.name}
                            </h4>
                            <ul className="beach-pricing-rates">
                              {extra.rates.map((rate) => (
                                <li key={rate.label}>
                                  <span>{renderFormattedText(rate.label)}</span>
                                  <strong>{rate.value}</strong>
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                    )}

                    {group.ctaHref && (
                      <a
                        href={group.ctaHref}
                        className="beach-pricing-card__cta"
                      >
                        {group.ctaLabel || "Prenota"}
                      </a>
                    )}
                  </article>
                ))}
              </div>
            )}

            {supplementSections.map((group) => (
              <article
                key={group.id}
                className="beach-pricing-card beach-pricing-card--supplements"
              >
                <h3 className="beach-pricing-card__title">{group.title}</h3>
                <div className="beach-supplements-grid">
                  {group.packages.map((pkg) => (
                    <div key={pkg.name} className="beach-supplement-item">
                      <h4 className="beach-supplement-item__title">
                        {pkg.name}
                      </h4>
                      {pkg.note && (
                        <p className="beach-supplement-item__note">
                          {renderFormattedText(pkg.note)}
                        </p>
                      )}
                      <ul className="beach-pricing-rates">
                        {pkg.rates.map((rate) => (
                          <li key={rate.label}>
                            <span>{renderFormattedText(rate.label)}</span>
                            <strong>{rate.value}</strong>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
                {group.ctaHref && (
                  <a href={group.ctaHref} className="beach-pricing-card__cta">
                    {group.ctaLabel || "Prenota"}
                  </a>
                )}
              </article>
            ))}
          </section>
        )}

        {/* Contacts and hours */}
        {beach.contacts && (
          <section className="beach-detail__section">
            <h2>Contatti e orari</h2>
            <div className="beach-detail__contacts-box">
              <div>
                <span className="beach-detail__contact-label">Indirizzo</span>
                <p>{beach.contacts.address}</p>
              </div>
              <div>
                <span className="beach-detail__contact-label">Orari</span>
                {beach.contacts.hours.map((h) => (
                  <p key={h.period}>
                    {h.period}: <strong>{h.schedule}</strong>
                  </p>
                ))}
              </div>
              <div>
                <span className="beach-detail__contact-label">Telefono</span>
                <p>
                  <a
                    href={beach.contacts.phoneHref}
                    className="beach-detail__phone"
                  >
                    {beach.contacts.phoneDisplay}
                  </a>
                </p>

                {beach.contacts.restaurantPhoneDisplay && (
                  <p className="beach-detail__subcontact">
                    Ristorante convenzionato
                    {beach.contacts.restaurantName
                      ? ` (${beach.contacts.restaurantName})`
                      : ""}
                    :{" "}
                    <a
                      href={beach.contacts.restaurantPhoneHref}
                      className="beach-detail__phone"
                    >
                      {beach.contacts.restaurantPhoneDisplay}
                    </a>
                  </p>
                )}
              </div>
            </div>
          </section>
        )}

        {/* Services and rules */}
        <section className="beach-detail__section">
          <h2>Approfondimenti</h2>
          <div className="beach-detail__accordions">
            <div className="beach-accordion">
              <button
                type="button"
                className="beach-accordion__trigger"
                aria-expanded={openAccordion === "services"}
                onClick={() => toggleAccordion("services")}
              >
                <span>Servizi disponibili in spiaggia</span>
                <span className="beach-accordion__icon">
                  {openAccordion === "services" ? "−" : "+"}
                </span>
              </button>
              {openAccordion === "services" && (
                <div className="beach-accordion__panel">
                  <ul className="beach-detail__services-list">
                    {beach.services.map((service) => (
                      <li key={service}>{service}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            <div className="beach-accordion">
              <button
                type="button"
                className="beach-accordion__trigger"
                aria-expanded={openAccordion === "rules"}
                onClick={() => toggleAccordion("rules")}
              >
                <span>{rulesSource.title}</span>
                <span className="beach-accordion__icon">
                  {openAccordion === "rules" ? "−" : "+"}
                </span>
              </button>
              {openAccordion === "rules" && (
                <div className="beach-accordion__panel">
                  {rulesSource.intro?.map((paragraph) => (
                    <p key={paragraph} className="beach-accordion__intro">
                      {paragraph}
                    </p>
                  ))}

                  <ol className="rules-list rules-list--compact">
                    {rulesSource.articles.map((article) => (
                      <li key={article.number} className="rule-item">
                        <div className="rule-item__badge">{article.number}</div>
                        <div className="rule-item__content">
                          <h4 className="rule-item__title">{article.title}</h4>
                          <p className="rule-item__text">
                            {renderFormattedText(article.text)}
                          </p>
                        </div>
                      </li>
                    ))}
                  </ol>
                </div>
              )}
            </div>

            {beach.conventions?.items?.length > 0 && (
              <div className="beach-accordion">
                <button
                  type="button"
                  className="beach-accordion__trigger"
                  aria-expanded={openAccordion === "conventions"}
                  onClick={() => toggleAccordion("conventions")}
                >
                  <span>{beach.conventions.title}</span>
                  <span className="beach-accordion__icon">
                    {openAccordion === "conventions" ? "−" : "+"}
                  </span>
                </button>
                {openAccordion === "conventions" && (
                  <div className="beach-accordion__panel">
                    <div className="beach-conventions-list">
                      {beach.conventions.items.map((item) => (
                        <div key={item.id} className="beach-convention-item">
                          <h4 className="beach-convention-item__title">
                            {item.label}
                          </h4>
                          <a
                            href={item.src}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="beach-convention-item__link"
                          >
                            Apri file
                          </a>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
            
            {/* Accommodations */}
            {beach.accommodations?.items?.length > 0 && (
              <div className="beach-accordion">
                <button
                  type="button"
                  className="beach-accordion__trigger"
                  aria-expanded={openAccordion === "accommodations"}
                  onClick={() => toggleAccordion("accommodations")}
                >
                  <span>{beach.accommodations.title}</span>
                  <span className="beach-accordion__icon">
                    {openAccordion === "accommodations" ? "−" : "+"}
                  </span>
                </button>
                {openAccordion === "accommodations" && (
                  <div className="beach-accordion__panel">
                    <div className="beach-accommodations-grid">
                      {beach.accommodations.items.map((place) => (
                        <article
                          key={place.id}
                          className="beach-accommodation-card"
                        >
                          <h4 className="beach-accommodation-card__title">
                            {place.name}
                          </h4>

                          {place.intro && (
                            <p className="beach-accommodation-card__intro">
                              {renderFormattedText(place.intro)}
                            </p>
                          )}

                          {place.offers?.length > 0 && (
                            <div className="beach-accommodation-card__block">
                              <ul className="beach-accommodation-card__list">
                                {place.offers.map((offer, idx) => (
                                  <li key={idx}>
                                    {renderFormattedText(offer)}
                                  </li>
                                ))}
                              </ul>
                            </div>
                          )}

                          {place.address && (
                            <p className="beach-accommodation-card__address">
                              {place.address}
                            </p>
                          )}

                          {place.contacts?.length > 0 && (
                            <div className="beach-accommodation-card__block">
                              <span className="beach-accommodation-card__label">
                                Contatti:
                              </span>
                              <ul className="beach-accommodation-card__contacts">
                                {place.contacts.map((c, idx) => (
                                  <li key={idx}>
                                    {c.label}:{" "}
                                    {c.phoneHref ? (
                                      <a
                                        href={c.phoneHref}
                                        className="beach-detail__phone"
                                      >
                                        {c.phoneDisplay}
                                      </a>
                                    ) : c.email ? (
                                      <a
                                        href={`mailto:${c.email}`}
                                        className="beach-detail__link"
                                      >
                                        {c.email}
                                      </a>
                                    ) : (
                                      <strong>{c.phoneDisplay}</strong>
                                    )}
                                  </li>
                                ))}
                              </ul>
                            </div>
                          )}
                        </article>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
