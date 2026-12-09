export default function BeachCard({
  name,
  location,
  description,
  image,
  imageAlt,
  href = "#",
  target,
  ctaLabel = "Scopri di più",
  onSelect,
  className = "",
}) {
  const handleClick = (event) => {
    if (onSelect) {
      event.preventDefault();
      onSelect();
    }
  };

  return (
    <article className={`beach-card ${className}`.trim()}>
      <div className="beach-card__media">
        <img
          src={image}
          alt={imageAlt || name}
          className="beach-card__image"
          loading="lazy"
        />
      </div>

      <div className="beach-card__body">
        <div className="beach-card__header">
          <h3 className="beach-card__title">{name}</h3>
          <h4 className="beach-card__location">{location}</h4>
        </div>
        <p className="beach-card__description">{description}</p>

        <a
          href={href}
          target={target}
          rel={target === "_blank" ? "noopener noreferrer" : undefined}
          className="beach-card__cta"
          onClick={handleClick}
        >
          {ctaLabel}
        </a>
      </div>
    </article>
  );
}
