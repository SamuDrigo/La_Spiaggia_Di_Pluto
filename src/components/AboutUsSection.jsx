import teamImage from "../images/team.jpg";

function BeachFlagIcon() {
  return (
    <svg
      className="about-us-section__highlight-icon"
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M5 2a1 1 0 0 1 1 1v1.18c1.17-.47 2.57-.68 4.13-.16 1.93.64 3.55.61 5.51-.05A1 1 0 0 1 17 4.92v9.5a1 1 0 0 1-.68.95c-2.25.75-4.32.78-6.64.01-1.4-.47-2.63-.36-3.68-.01V21a1 1 0 1 1-2 0V3a1 1 0 0 1 1-1Z" />
    </svg>
  );
}

function PawHeartIcon() {
  return (
    <svg
      className="about-us-section__highlight-icon"
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <circle cx="5.5" cy="9.5" r="2.2" />
      <circle cx="9.5" cy="5.5" r="2.2" />
      <circle cx="14.5" cy="5.5" r="2.2" />
      <circle cx="18.5" cy="9.5" r="2.2" />
      <path d="M12 10.5c-3.1 0-6 2.3-6 5.2 0 1.8 1.4 3.1 3.2 3.1 1.1 0 1.9-.4 2.8-.4s1.7.4 2.8.4c1.8 0 3.2-1.3 3.2-3.1 0-2.9-2.9-5.2-6-5.2Z" />
    </svg>
  );
}

function HeadsetSupportIcon() {
  return (
    <svg
      className="about-us-section__highlight-icon"
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12 2a9 9 0 0 0-9 9v6a3 3 0 0 0 3 3h1a2 2 0 0 0 2-2v-4a2 2 0 0 0-2-2H5v-1a7 7 0 0 1 14 0v1h-2a2 2 0 0 0-2 2v4a2 2 0 0 0 2 2h1a3 3 0 0 0 3-3v-6a9 9 0 0 0-9-9Z" />
    </svg>
  );
}

const DEFAULT_HIGHLIGHT_ICONS = [
  BeachFlagIcon,
  PawHeartIcon,
  HeadsetSupportIcon,
];

export default function AboutUsSection({
  id = "chi-siamo",
  eyebrow = "Chi siamo",
  title = "Una vacanza al mare pensata davvero per te e il tuo cane",
  paragraphs = [
    "Considerato il successo della nostra prima spiaggia, “La Spiaggia di Pluto”, ci siamo fatti coraggio e abbiamo deciso di replicare l’avventura di Bibione aprendo una spiaggia in Friuli Venezia Giulia a Marina Julia (Monfalcone). Dalla Stagione 2024 abbiamo triplicato con una nuova e incantevole location: Ceriale, provincia di Savona. Ad oggi vantiamo 5 spiagge ormai affermate come quelle di Bibione, Monfalcone, Ceriale e Savona e una seconda e nuovissima spiaggia a Savona",
    "La nuova spiaggia per cani ha preso il nome “La Spiaggia di Pippo” proprio per segnare questa piccola grande nostra evoluzione, ma dietro le quinte ci sarà sempre la nostra esperienza e competenza. Da noi troverete personale qualificato disponibile per ogni tipo di bisogno, inoltre ricordatevi che da noi i cani possono entrare in acqua in qualsiasi fascia oraria e senza limitazioni di tempo.",
    "Non ci resta che augurarvi un’estate ricca di sole, mare e relax. A presto!",
  ],
  highlights = [
    { number: "5", label: "Spiagge attrezzate", icon: BeachFlagIcon },
    { number: "100%", label: "Pet-friendly", icon: PawHeartIcon },
    {
      number: "7/7",
      label: "Assistenza in spiaggia",
      icon: HeadsetSupportIcon,
    },
  ],
  image = teamImage,
  imageAlt = "Lo staff de La Spiaggia di Pluto e La Spiaggia di Pippo",
}) {
  return (
    <section id={id} className="about-us-section">
      <div className="about-us-section__container">
        <div className="about-us-section__layout">
          <div className="about-us-section__content">
            {eyebrow && (
              <span className="about-us-section__eyebrow">{eyebrow}</span>
            )}
            <h2 className="about-us-section__title">{title}</h2>

            {paragraphs.map((text, index) => (
              <p key={index} className="about-us-section__text">
                {text}
              </p>
            ))}

            {highlights.length > 0 && (
              <div className="about-us-section__highlights">
                {highlights.map((item, index) => {
                  const IconComponent =
                    item.icon ||
                    DEFAULT_HIGHLIGHT_ICONS[
                      index % DEFAULT_HIGHLIGHT_ICONS.length
                    ];

                  return (
                    <div
                      key={item.label}
                      className="about-us-section__highlight"
                    >
                      <IconComponent />
                      <div className="about-us-section__highlight-body">
                        <strong className="about-us-section__highlight-number">
                          {item.number}
                        </strong>
                        <span className="about-us-section__highlight-label">
                          {item.label}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          <div className="about-us-section__media">
            <img
              src={image}
              alt={imageAlt}
              className="about-us-section__image"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
