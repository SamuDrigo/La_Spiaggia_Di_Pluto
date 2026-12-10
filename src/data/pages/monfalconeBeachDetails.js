import monfalconeHero from "../../images/beachscreen.jpg";
import { BEACH_CONTACTS } from "../contacts";
import { BEACH_RULES } from "../rules";

const monfalconeContact = BEACH_CONTACTS.find((c) => c.id === "contact-2");

export const monfalconeBeachDetails = {
  id: "monfalcone",
  name: monfalconeContact?.name || "La Spiaggia di Pippo",
  location: monfalconeContact?.location || "Monfalcone (GO)",
  subtitle: "La spiaggia pet-friendly di Marina Julia in Friuli-Venezia Giulia",
  heroImage: monfalconeHero,
  description: [
    "Aperta nel 2019 nella spiaggia di Marina Julia a Monfalcone.",
    "Ogni postazione è organizzata per garantire tranquillità e comodità, con accesso diretto al mare dove i cani possono nuotare liberamente e, il plus di un chiosco per i bagnanti.",
  ],
  stats: [
    { label: "Recinti", value: "4" },
    { label: "Piazzole", value: "50" },
    { label: "Cani", value: "100" },
    { label: "Bagnanti", value: "200" },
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
        id: "rows-1-3",
        title: "Postazioni classiche",
        packages: [
          {
            name: "Ombrellone e due lettini",
            rates: [
              { label: "Giornaliero", value: "€ 30,00" },
              { label: "Mezza giornata (**dalle 14:00**)", value: "€ 20,00" },
              { label: "Settimanale", value: "€ 190,00" },
            ],
          },
          {
            name: "Ombrellone familiare (2 ombrelloni e 4 lettini)",
            rates: [
              { label: "Giornaliero", value: "€ 50,00" },
              { label: "Mezza giornata (**dalle 14:00**)", value: "€ 35,00" },
              { label: "Settimanale", value: "€ 320,00" },
            ],
          },
        ],
        ctaLabel: "Prenota",
        ctaHref: "#",
      },
      {
        id: "igloo",
        title: "Igloo e due lettini",
        packages: [
          {
            name: "Igloo e due lettini",
            rates: [
              { label: "Giornaliero", value: "€ 30,00" },
              { label: "Mezza giornata (**dalle 14:00**)", value: "€ 20,00" },
              { label: "Settimanale", value: "€ 190,00" },
            ],
          },
        ],
        extras: [],
        ctaLabel: "Prenota",
        ctaHref: "#",
      },
      {
        id: "fenced-areas",
        title: "Postazioni recintate",
        packages: [
          {
            name: "Ombrellone recintato e due lettini",
            rates: [
              { label: "Giornaliero", value: "€ 45,00" },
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
            ],
          },
          {
            name: "Sdraio",
            rates: [
              { label: "Giornaliero", value: "€ 6,00" },
              { label: "Settimanale", value: "€ 36,00" },
            ],
          },
          {
            name: "Sedia regista",
            rates: [
              { label: "Giornaliero", value: "€ 6,00" },
              { label: "Settimanale", value: "€ 36,00" },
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
  contacts: monfalconeContact,
  services: [
    "Ombrellone con attacco di sicurezza per il guinzaglio",
    "Ciotola per l’acqua e lettino dedicato al cane",
    "Doccette e punti acqua distribuiti in spiaggia",
    "Area dedicata al movimento e giochi",
    "Assistenza dello staff in spiaggia",
  ],
  rulesData: BEACH_RULES,
};