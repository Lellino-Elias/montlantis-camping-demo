import type { CampsiteConfig } from "../types";

/**
 * Camping Montlantis — Bartholomäberg, Montafon (Vorarlberg).
 * Quelle: raw/digest (montlantis.at). Bilderarm: nur 5 platz-eigene Fotos in Library →
 * Hero (MTB) + camping.features (3) + mobilheime (1 Amara). Pillars & Galerie blenden sich
 * ehrlich aus (keine weiteren eindeutigen, platz-eigenen Bilder übrig). Aktivitäts-/Region-
 * Bilder der Quelle stammen von golm.at/montafon.at (fremd) → bewusst NICHT verwendet.
 */
const IMG = "/campsites/montlantis";

const montlantis: CampsiteConfig = {
  name: "Camping Montlantis",
  shortName: "Montlantis",
  slug: "montlantis",
  ort: "Bartholomäberg",
  region: "Vorarlberg",
  brandKind: "Camping im Montafon",
  regionLong: "Montafon · Vorarlberg · Österreich",

  heroVariant: "center",

  claim: "Dein Basislager im Montafon, direkt unterm Golm",
  claimEmphasis: "im Montafon",
  emailDetail: "der idyllische Angelsee gleich neben dem Platz",
  intro:
    "Mitten in Bartholomäberg campst du mit Blick auf die Vorarlberger Berge — ganzjährig geöffnet, hundefreundlich und nur 800 Meter von der Golm-Talstation entfernt.",

  logo: { src: `${IMG}/logo.png`, alt: "Camping Montlantis Logo" },

  statement: {
    text: "Bei uns startest du direkt vom Stellplatz ins Abenteuer — der Golm liegt nur 800 Meter entfernt.",
    emphasis: "direkt vom Stellplatz",
  },

  // Bilderarm: keine 3 weiteren eindeutigen, platz-eigenen Fotos für Pillar-Kacheln übrig →
  // Pillar-/Statement-Block blendet sich ehrlich aus (lieber leer als ein fremdes/doppeltes Bild).
  pillars: [],

  usps: [
    "Ganzjährig geöffnet",
    "Stellplätze mit Strom",
    "Hunde willkommen",
    "Kostenloses WLAN",
    "800 m zur Golm-Talstation",
    "Autonomer Check-in",
  ],

  trust: {
    heading: "Frisch eröffnet, geführt mit Herzblut",
    headingEmphasis: "Herzblut",
    intro:
      "Patrick und Maria haben Montlantis im Dezember 2024 als Herzensprojekt übernommen — moderne Sanitäranlagen, faire Preise und ein Platz mitten in der Natur, der von Saison zu Saison weiterwächst.",
  },

  awards: [],

  hero: {
    aerial: { src: `${IMG}/hero-mtb.webp`, alt: "Mountainbiker in den Bergen des Montafon bei Camping Montlantis" },
  },

  camping: {
    heading: "Campen mitten im Montafon",
    intro:
      "Auf rund 10.000 m² findest du Platz für Zelt, Van, Wohnwagen und Camper — dazu Grillplatz, moderne Sanitäranlagen und kurze Wege in die Berge.",
    features: [
      {
        title: "Grillplatz & Freizeitbereich",
        text: "Neuer Freizeitbereich mit Grillstelle, Tischtennis und Brennholz — der Treffpunkt für gemütliche Campingabende.",
        image: { src: `${IMG}/camping-grillplatz.webp`, alt: "Grillplatz mit Feuerstelle und Sitzbänken bei Camping Montlantis" },
      },
      {
        title: "85 Stellplätze in der Natur",
        text: "Platz für Wohnwagen, Camper, Van und Zelt auf rund 10.000 m², 80 davon mit eigenem Stromanschluss.",
        image: { src: `${IMG}/camping-stellplaetze.webp`, alt: "Stellplätze mit Wohnwagen und Zelten bei Camping Montlantis" },
      },
      {
        title: "Neu: Mietwohnwagen Amara",
        text: "Kein eigenes Equipment? Der voll ausgestattete Mietwohnwagen Amara steht für dich startklar bereit.",
        image: { src: `${IMG}/camping-amara-aussen.webp`, alt: "Mietwohnwagen Amara von außen bei Camping Montlantis" },
      },
    ],
  },

  mobilheime: {
    heading: "Mieten statt mitbringen",
    intro:
      "Du reist ohne eigenen Wohnwagen an? Bei uns mietest du den Amara — bezugsfertig eingerichtet mitten im Montafon.",
    items: [
      {
        name: "Mietwohnwagen Amara",
        kind: "Mietwohnwagen",
        text: "Gemütlich eingerichtet mit eigener Küche, Sitzecke und Schlafbereich — ideal, wenn du ohne Ausrüstung anreist.",
        image: { src: `${IMG}/mobilheim-amara-innen.webp`, alt: "Küchenzeile und Sitzecke im Mietwohnwagen Amara bei Camping Montlantis" },
        features: ["Eigene Küche", "Gemütliche Sitzecke", "Endreinigung € 90 optional"],
      },
    ],
  },

  anreise: {
    heading: "Mit Bus, Bahn oder Auto ins Montafon",
    modes: [
      {
        title: "Mit dem Auto",
        text: "Über die A14 Rheintalautobahn bis Bludenz, dann hinauf ins Montafon nach Bartholomäberg — Parkplatz direkt am Platz.",
      },
      {
        title: "Mit Bahn & Bus",
        text: "Bahnhof Vandans liegt nur 1,2 km entfernt, die Bushaltestelle befindet sich direkt vor dem Campingplatz.",
      },
      {
        title: "Zu Fuß zum Berg",
        text: "Bis zur Talstation Golm sind es nur rund 800 Meter — Wander- und Bikerouten starten direkt am Platz.",
      },
    ],
  },

  galerie: {
    heading: "Eindrücke vom Platz",
    headingEmphasis: "Eindrücke",
    intro: "Ein paar Aufnahmen vom Campingplatz Montlantis im Montafon.",
    tag: "Montafon, Vorarlberg",
    // Bilderarm: keine 4 eindeutigen, sonst ungenutzten Fotos übrig → Galerie blendet sich aus.
    images: [],
  },

  booking: {
    heading: "Sichere dir deinen Platz im Montafon",
    headingEmphasis: "im Montafon",
    intro: "Wähle Zeitraum und Personen — gebucht wird bequem online, der autonome Check-in ist inklusive.",
    pricesArePlaceholder: false,
    priceNote:
      "ab-Preis günstigste Kategorie (S1, Sommersaison A): € 9 Stellplatz + € 9 pro Person · 2 Personen · Strom € 5/Tag und Ortstaxe € 2,20/Person zzgl.",
    highlight: { title: "Ganzjährig geöffnet", text: "Montlantis hat 365 Tage im Jahr geöffnet — Camping auch im Winter." },
    categories: [{ id: "stellplatz", label: "Stellplatz", perNight: 27, perExtraGuest: 9 }],
  },

  kontakt: {
    coords: { lat: 47.091101, lng: 9.879992 },
    tel: "+41 78 240 37 38",
    telHref: "tel:+41782403738",
    mail: "campingmontlantis@gmail.com",
    adresse: "Rätikonweg 8 · 6781 Bartholomäberg · Montafon, Österreich",
  },

  languages: ["DE"],

  nav: [
    { label: "Camping", href: "#camping", children: [
      { label: "Stellplätze", href: "#camping" },
      { label: "Mietwohnwagen", href: "#mobilheime" },
    ]},
    { label: "Anreise", href: "#anreise" },
    { label: "Preise", href: "#booking" },
    { label: "Kontakt", href: "#kontakt" },
  ],
};

export default montlantis;
