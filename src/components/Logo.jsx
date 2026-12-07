import logoImg from "../images/Logo.png";

export default function Logo({
  to = "/",
  alt = "Logo spiaggia per cani",
  className = "",
  imgClassName = "",
}) {
  return (
    <a href={to} className={`logo ${className}`.trim()} aria-label={alt}>
      <img
        src={logoImg}
        alt={alt}
        className={`logo__img ${imgClassName}`.trim()}
      />
    </a>
  );
}
