import savonaHero from "../../images/beachscreen.jpg";
import { BEACH_CONTACTS } from "../contacts";
import { BEACH_RULES } from "../rules";

const savonaContact = BEACH_CONTACTS.find((c) => c.id === "contact-4");

export const savonaBeachDetails = {
  id: "savona",
  name: savonaContact?.name || "La Spiaggia di Pippo",
  location: savonaContact?.location || "Savona (SV)",
  subtitle: "La spiaggia pet-friendly sulla riviera ligure",
  heroImage: savonaHero,
  description: [
    "Una nuova spiaggia sulla riviera ligure.",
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
              { label: "Giornaliero", value: "€ 40,00" },
              { label: "Mezza giornata (**dalle 14:00**)", value: "€ 30,00" },
              { label: "Settimanale", value: "€ 255,00" },
              { label: "Stagionale", value: "€ 2.900,00"},
            ],
          },
          {
            name: "Ombrellone familiare (2 ombrelloni, 4 lettini e max 2 cani)",
            rates: [
              { label: "Giornaliero", value: "€ 60,00" },
              { label: "Mezza giornata (**dalle 14:00**)", value: "€ 50,00" },
              { label: "Settimanale", value: "€ 400,00" },
            ],
          },
        ],
        ctaLabel: "Prenota",
        ctaHref: "#",
      },
      {
        id: "row-1",
        title: "Postazioni VIP (I Fila)",
        packages: [
          {
            name: "Ombrellone e due lettini",
            rates: [
              { label: "Giornaliero", value: "€ 50,00" },
              { label: "Settimanale", value: "€ 325,00" },
              { label: "Stagionale", value: "€ 3.500,00"},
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
            name: "Cabina",
            rates: [
              { label: "Giornaliero", value: "€ 10,00" },
              { label: "Settimanale", value: "€ 60,00" },
              { label: "Stagionale", value: "€ 1.500,00"},
            ],
          },
          {
            name: "Sedia regista",
            rates: [
              { label: "Giornaliero", value: "€ 7,00" },
              { label: "Settimanale", value: "€ 42,00" },
            ],
          },
          {
            name: "Lettino cane",
            rates: [{ label: "Giornaliero", value: "€ 6,00" }],
          },
          {
            name: "Terzo cane con supplemento",
            note: "(se di piccola taglia e a discrezione del personale)",
            rates: [{ label: "Giornaliero", value: "€ 6,00" }],
          },
        ],
        extras: [],
      },
    ],
  },
  contacts: savonaContact,
  services: [
    "Ombrellone con attacco di sicurezza per il guinzaglio",
    "Ciotola per l’acqua e lettino dedicato al cane",
    "Doccette e punti acqua distribuiti in spiaggia",
    "Area dedicata al movimento e giochi",
    "Assistenza dello staff in spiaggia",
  ],
  rulesData: BEACH_RULES,
};