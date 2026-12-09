import bibioneHero from "../../images/beachscreen.jpg";
import agenzieConvenzionateImg from "../../images/Agenzie-convenzionate.jpg";
import hotelsPdf from "../../assets/Hotels-La-Spiaggia-di-Pluto-Bibione.pdf";
import { BEACH_CONTACTS } from "../contacts";
import { BEACH_RULES } from "../rules";

const bibioneContact = BEACH_CONTACTS.find((c) => c.id === "contact-1");

export const bibioneBeachDetails = {
  id: "bibione",
  name: bibioneContact?.name || "La Spiaggia di Pluto",
  location: bibioneContact?.location || "Bibione (VE)",
  subtitle:
    "La prima spiaggia attrezzata per cani in Italia, punto di riferimento per le vacanze insieme al tuo amico a quattro zampe.",
  heroImage: bibioneHero,
  description: [
    "Situata nel settore est di Bibione, La Spiaggia di Pluto offre ampi spazi pensati per il benessere del cane e il relax di chi viaggia con lui.",
    "Ogni postazione è organizzata per garantire tranquillità e comodità, con accesso diretto al mare e uno specchio d’acqua dedicato dove i cani possono nuotare liberamente.",
  ],
  stats: [
    { label: "Recinti", value: "18" },
    { label: "Piazzole", value: "250" },
    { label: "Cani", value: "500" },
    { label: "Bagnanti", value: "1000" },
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
        title: "I, II, III Fila",
        packages: [
          {
            name: "Ombrellone e due lettini",
            rates: [
              { label: "Giornaliero", value: "€ 31,00" },
              { label: "Mezza giornata (**dalle 14:00**)", value: "€ 24,00" },
              { label: "Settimanale", value: "€ 196,00" },
            ],
          },
          {
            name: "Ombrellone familiare (2 ombrelloni e 4 lettini)",
            rates: [
              { label: "Giornaliero", value: "€ 57,00" },
              { label: "Mezza giornata (**dalle 14:00**)", value: "€ 43,00" },
              { label: "Settimanale", value: "€ 356,00" },
            ],
          },
        ],
        extras: [
          {
            name: "Differenza Voucher",
            rates: [
              { label: "Giornaliero", value: "€ 13,50" },
              { label: "Settimanale", value: "€ 87,00" },
            ],
          },
          {
            name: "Diritti di prenotazione",
            rates: [
              { label: "Giornaliero", value: "€ 4,00" },
              { label: "Settimanale", value: "€ 26,00" },
            ],
          },
        ],
        ctaLabel: "Prenota",
        ctaHref: "#",
      },
      {
        id: "row-4",
        title: "IV Fila",
        packages: [
          {
            name: "Ombrellone, lettino e sdraio",
            rates: [
              { label: "Giornaliero", value: "€ 26,00" },
              { label: "Mezza giornata (**dalle 14:00**)", value: "€ 20,00" },
              { label: "Settimanale", value: "€ 160,00" },
            ],
          },
          {
            name: "Ombrellone familiare (2 ombrelloni e 2 lettini e 2 sdraio)",
            rates: [
              { label: "Giornaliero", value: "€ 47,00" },
              { label: "Mezza giornata (**dalle 14:00**)", value: "€ 36,00" },
              { label: "Settimanale", value: "€ 290,00" },
            ],
          },
        ],
        extras: [
          {
            name: "Differenza Voucher",
            rates: [
              { label: "Giornaliero", value: "€ 8,00" },
              { label: "Settimanale", value: "€ 55,00" },
            ],
          },
          {
            name: "Diritti di prenotazione",
            rates: [
              { label: "Giornaliero", value: "€ 2,00" },
              { label: "Settimanale", value: "€ 14,00" },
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
              { label: "Giornaliero", value: "€ 31,00" },
              { label: "Mezza giornata (**dalle 14:00**)", value: "€ 24,00" },
              { label: "Settimanale", value: "€ 196,00" },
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
          {
            name: "Igloo recintato e due lettini",
            rates: [
              { label: "Giornaliero", value: "€ 47,00" },
              { label: "Settimanale", value: "€ 300,00" },
            ],
          },
          {
            name: "Area VIP recintata",
            rates: [
              { label: "Giornaliero", value: "€ 55,00" },
              { label: "Settimanale", value: "€ 335,00" },
            ],
          },
        ],
        extras: [],
        ctaLabel: "Prenota",
        ctaHref: "#",
      },
      {
        id: "seasonal-comfort",
        title: "Piazzola comfort stagionale",
        packages: [
          {
            name: "Tariffe per fila",
            rates: [
              { label: "I fila", value: "€ 2.200,00" },
              { label: "II fila", value: "€ 2.100,00" },
              { label: "III fila", value: "€ 1.900,00" },
              { label: "Dalla IV fila", value: "€ 1.700,00" },
            ],
          },
        ],
        extras: [],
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
            name: "Lettino matrimoniale",
            rates: [
              { label: "Giornaliero", value: "€ 15,00" },
              { label: "Settimanale", value: "€ 90,00" },
            ],
          },
          {
            name: "Lettino cane",
            rates: [
              { label: "Giornaliero", value: "€ 6,00" },
            ],
          },
          {
            name: "Terzo cane con supplemento",
            note: "(se di piccola taglia e a discrezione del personale)",
            rates: [
              { label: "Giornaliero", value: "€ 6,00" },
            ],
          },
        ],
        extras: [],
      },
    ],
  },
  contacts: bibioneContact,
  services: [
    "Ombrellone con attacco di sicurezza per il guinzaglio",
    "Ciotola per l’acqua e lettino dedicato al cane",
    "Doccette e punti acqua distribuiti in spiaggia",
    "Area dedicata al movimento e giochi",
    "Assistenza dello staff in spiaggia",
  ],
  rulesData: BEACH_RULES,
  conventions: {
    title: "Hotel e agenzie convenzionate",
    items: [
      {
        id: "agencies",
        label: "Agenzie convenzionate",
        src: agenzieConvenzionateImg,
      },
      {
        id: "hotels",
        label: "Hotel convenzionati",
        src: hotelsPdf,
      },
    ],
  },
};