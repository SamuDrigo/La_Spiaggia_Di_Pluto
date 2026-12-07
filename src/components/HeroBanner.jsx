import heroBackground from '../images/beachscreen.jpg';

export default function HeroBanner({
  id = 'hero',
  title = 'La Spiaggia di Pluto e di Pippo',
  subtitle = 'Le migliori spiagge per cani in Italia',
  backgroundImage = heroBackground,
}) {
  const bannerStyle = backgroundImage
    ? { backgroundImage: `url(${backgroundImage})` }
    : undefined;

  return (
    <section
      id={id}
      className="hero-banner"
      style={bannerStyle}
      aria-label={title}
    >
      <div className="hero-banner__overlay">
        <div className="hero-banner__content">
          <h1 className="hero-banner__title">{title}</h1>
          {subtitle && <p className="hero-banner__subtitle">{subtitle}</p>}
        </div>
      </div>
    </section>
  );
}