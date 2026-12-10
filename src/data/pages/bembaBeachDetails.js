import bembaHero from "../../images/beachscreen.jpg";
import { BEACH_CONTACTS } from "../contacts";
import { BEACH_RULES } from "../rules";

const bembaContact = BEACH_CONTACTS.find((c) => c.id === "contact-5");

export const bembaBeachDetails = {
  id: "bemba",
  name: bembaContact?.name || "Bemba Beach",
  location: bembaContact?.location || "Ceriale (SV)",
  subtitle: "La spiaggia pet-friendly sulla riviera ligure",
  heroImage: bembaHero,
  description: [
    "Siamo pronti a darti il benvenuto sulla nostra nuovissima spiaggia, dove il mare cristallino e la sabbia dorata creano il palcoscenico perfetto per la tua estate. Con servizi moderni e un’atmosfera accogliente.",
    "Ogni postazione è organizzata per garantire tranquillità e comodità, con accesso diretto al mare dove i cani possono nuotare liberamente e, il plus di un chiosco per i bagnanti.",
  ],
  stats: [
    { label: "Recinti", value: "?" },
    { label: "Piazzole", value: "?" },
    { label: "Cani", value: "?" },
    { label: "Bagnanti", value: "?" },
  ],
  highlights: [
    "Accesso al mare dedicato senza vincoli di orario",
    "Postazioni e dotazioni pensate per il comfort del cane",
    "Staff presente in spiaggia per assistenza quotidiana",
    "Spazi curati per una convivenza serena",
  ],
  pricing: {
    notes: [
      "La **mezza giornata** ha inizio **dalle 14:00** ed è **non prenotabile** (soggetta a disponibilità direttamente in cassa).",
    ],
    sections: [
      {
        id: "rows-2",
        title: "Postazioni classiche",
        packages: [
          {
            name: "Ombrellone e due lettini",
            rates: [
              { label: "Giornaliero", value: "€ 35,00" },
              { label: "Mezza giornata (**dalle 14:00**)", value: "€ ?" },
              { label: "Settimanale", value: "€ 230,00" },
              { label: "Stagionale", value: "€ 2.800,00"},
            ],
          },
          {
            name: "Postazione Hawaii (Obbrellone di paglia e 2 lettini in bamboo)",
            rates: [
              { label: "Giornaliero", value: "€ 45,00" },
              { label: "Mezza giornata (**dalle 14:00**)", value: "€ ??" },
              { label: "Settimanale", value: "€ 290,00" },
            ],
          },
        ],
        ctaLabel: "Prenota",
        ctaHref: "#",
      },
      {
        id: "supplements",
        title: "Supplementi",
        packages: [
          {
            name: "Lettino",
            rates: [
              { label: "Giornaliero", value: "€ 10,00" },
              { label: "Settimanale", value: "€ 60,00" },
              { label: "Stagionale", value: "€ 1.600,00"},
            ],
          },
          {
            name: "Lettino Matrimoniale",
            rates: [
              { label: "Giornaliero", value: "€ 15,00" },
              { label: "Settimanale", value: "€ 90,00" },
            ],
          },
          {
            name: "Sdraio MonteCarlo",
            rates: [
              { label: "Giornaliero", value: "€ 10,00" },
              { label: "Settimanale", value: "€ 60,00" },
            ],
          },
          {
            name: "Sedia regista",
            rates: [
              { label: "Giornaliero", value: "€ 8,00" },
              { label: "Settimanale", value: "€ 48,00" },
            ],
          },
          {
            name: "Lettino cane ??",
            rates: [{ label: "Giornaliero", value: "€ 6,00" }],
          },
          {
            name: "Terzo cane con supplemento ??",
            note: "(se di piccola taglia e a discrezione del personale)",
            rates: [{ label: "Giornaliero", value: "€ 6,00" }],
          },
        ],
        extras: [],
      },
    ],
  },
  contacts: bembaContact,
  services: [
    "Ombrellone con attacco di sicurezza per il guinzaglio",
    "Ciotola per l’acqua e lettino dedicato al cane",
    "Doccette e punti acqua distribuiti in spiaggia",
    "Area dedicata al movimento e giochi",
    "Assistenza dello staff in spiaggia",
  ],
  rulesData: BEACH_RULES,
};