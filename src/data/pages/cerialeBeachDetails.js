import cerialeHero from "../../images/beachscreen.jpg";
import { BEACH_CONTACTS } from "../contacts";
import { BEACH_RULES } from "../rules";

const cerialeContact = BEACH_CONTACTS.find((c) => c.id === "contact-3");

export const cerialeBeachDetails = {
  id: "ceriale",
  name: cerialeContact?.name || "La Spiaggia di Pippo",
  location: cerialeContact?.location || "Ceriale (GO)",
  subtitle: "La spiaggia pet-friendly di Ceriale, Liguria.",
  heroImage: cerialeHero,
  description: [
    "Nasciamo nel 2018 nell’incantevole riviera ligure, più precisamente ad Albenga su una bella spiaggia di fronte all’Isola Gallinara. Nel 2024 ci siamo trasferiti a Ceriale, provincia di Savona",
    "Ogni postazione è organizzata per garantire tranquillità e comodità, con accesso diretto al mare dove i cani possono nuotare liberamente e, un ristorante aperto sia pranzo che a cena.",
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
    "Un ristorante aperto sia a pranzo che a cena",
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
              { label: "Giornaliero", value: "€ 40,00" },
              { label: "Mezza giornata (**dalle 14:00**)", value: "€ 30,00" },
              { label: "Settimanale", value: "€ 250,00" },
              { label: "Stagionale", value: "€ 2.900,00" },
            ],
          },
          {
            name: "Ombrellone familiare (2 ombrelloni e 4 lettini)",
            rates: [
              { label: "Giornaliero", value: "€ 70,00" },
              { label: "Mezza giornata (**dalle 14:00**)", value: "€ ??" },
              { label: "Settimanale", value: "€ 480,00" },
            ],
          },
        ],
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
              { label: "Giornaliero", value: "€ 55,00" },
              { label: "Settimanale", value: "€ 335,00" },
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
            name: "Lettino matrimoniale",
            rates: [
              { label: "Giornaliero", value: "€ 15,00" },
              { label: "Settimanale", value: "€ 90,00" },
            ],
          },
          {
            name: "Sedia regista",
            rates: [
              { label: "Giornaliero", value: "€ 8,00" },
              { label: "Settimanale", value: "€ 38,00" },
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
      {
        id: "parking",
        title: "Parcheggio",
        packages: [
          {
            name: "Parcheggio clienti",
            rates: [{ label: "Giornaliero", value: "€ 10,00" }],
          },
          {
            name: "Parcheggio non clienti",
            rates: [{ label: "Giornaliero", value: "€ 15,00" }],
          },
          {
            name: "Parcheggio mezza giornata (**dalle 14:00**)",
            rates: [{ label: "Giornaliero", value: "€ 6,00" }],
          }
        ],
      },
    ],
  },
  contacts: cerialeContact,
  services: [
    "Ombrellone con attacco di sicurezza per il guinzaglio",
    "Ciotola per l’acqua e lettino dedicato al cane",
    "Doccette e punti acqua distribuiti in spiaggia",
    "Area dedicata al movimento e giochi",
    "Assistenza dello staff in spiaggia",
  ],
  rulesData: BEACH_RULES,
  accommodations: {
    title: "Gli alloggi vicino a noi",
    items: [
      {
        id: "agricamping-oasi-ceriale",
        name: "AGRICAMPING OASI CERIALE",
        offers: [
          "**Piazzole per camper** attrezzate con **acqua potabile** ed **energia elettrica**, ideali per chi cerca una sosta comoda e rilassante.",
          "**Country house**: un villino indipendente con **giardino completamente recintato**, **parcheggio privato** e spazio sufficiente per ospitare fino a **6 persone**. Perfetto per famiglie o gruppi di amici.",
        ],
        address: "Via Pineo 63, Ceriale (SV)",
        contacts: [
          {
            label: "Per piazzole camper",
            phoneDisplay: "Tel. 393 5054378",
            phoneHref: "tel:+393935054378",
          },
          {
            label: "Per il villino",
            phoneDisplay: "Tel. 340 7889219",
            phoneHref: "tel:+393407889219",
          },
        ],
      },
      {
        id: "residence-sabrina",
        name: "RESIDENCE SABRINA",
        offers: [
          "**Monolocali e bilocali** completamente attrezzati, con ambienti **accoglienti e funzionali**, ideali per famiglie, coppie o piccoli gruppi.",
        ],
        address: "Via Orti del Largo 135, Ceriale (SV)",
        contacts: [
          {
            label: "Tel.",
            phoneDisplay: "+39 0182 99.02.10",
            phoneHref: "tel:+390182990210",
          },
          {
            label: "Email",
            email: "info@residencesabrina.com",
          },
        ],
      },
    ],
  },
};
