/**
 * Centrale configuratie voor Chain Solutions.
 * Pas hier eenvoudig de Google Agenda-boekingslink, contactgegevens of teksten aan.
 */
export const siteConfig = {
  name: "Chain Solutions",
  tagline: "Slimme AI-schakels in uw bedrijfsprocessen.",
  description:
    "Wij onderzoeken uw huidige werkprocessen en bouwen betrouwbare AI-oplossingen die repetitieve taken overnemen en het hele proces verbeteren.",
  email: "info@chain-solutions.nl",
  phoneDisplay: "",
  phoneHref: "",
  location: "Nederland",

  /**
   * GOOGLE AGENDA BOEKINGSPAGINA:
   * Plak hier de volledige embed-URL van jullie Google Agenda afspraakplanning.
   * Vind deze in Google Agenda -> Afspraakplanning -> Delen -> Website insluiten -> src="..."
   * Voorbeeld: "https://calendar.google.com/calendar/appointments/schedules/AcZssZ...?gv=true"
   *
   * Tip: Zolang deze leeg is (""), toont de site een keurige preview-kaart zodat er geen
   * lege of kapotte iframe zichtbaar is. Zodra u de URL invult werkt zowel de pop-up als
   * de ingebedde kalender direct automatisch.
   */
  googleBookingUrl:
    "https://calendar.google.com/calendar/appointments/schedules/AcZssZ0v_99OPHELo3GWD1l8QsfzAieEfUL-vR3gEi7e4VYLsfDD4j0_R4f_mEIKXr17j6s2IuovNEKt?gv=true",

  /**
   * Directe deellink (wordt gebruikt voor "Open in nieuw tabblad").
   */
  googleBookingDirectUrl: "https://calendar.app.google/Wrsyc2GqU5Rz7SyK8",

  navLinks: [
    { label: "Voorbeelden", href: "#voorbeelden" },
    { label: "Oplossingen", href: "#oplossingen" },
    { label: "Aanpak", href: "#aanpak" },
    { label: "Veelgestelde vragen", href: "#vragen" },
  ],
};

export interface ProcessExample {
  id: string;
  number: string;
  title: string;
  category: string;
  timeNote: string;
  beforeTitle: string;
  beforePoints: string[];
  afterTitle: string;
  afterPoints: string[];
  controlNote: string;
}

export const processExamples: ProcessExample[] = [
  {
    id: "offerte",
    number: "01",
    title: "Aanvraag naar offerte",
    category: "Sales & calculatie",
    timeNote: "Minder overtypwerk bij elke aanvraag",
    beforeTitle: "Nu: losse mails en handmatig invullen",
    beforePoints: [
      "Aanvragen komen verspreid binnen via e-mail, telefoon en formulieren.",
      "Gegevens worden handmatig overgenomen in Excel of een Word-sjabloon.",
      "Prijzen, voorwaarden en uitzonderingen staan in losse documenten.",
    ],
    afterTitle: "Straks: conceptofferte staat automatisch klaar",
    afterPoints: [
      "AI leest de aanvraag uit en bundelt alle relevante klantinformatie.",
      "Een eerste conceptofferte wordt opgebouwd volgens uw vaste regels en tarieven.",
      "Ontbrekende gegevens of afwijkingen worden direct als aandachtspunt gemarkeerd.",
    ],
    controlNote: "Uw medewerker controleert de opzet en verstuurt de offerte zelf.",
  },
  {
    id: "klantvragen",
    number: "02",
    title: "E-mail & klantvragen",
    category: "Service & support",
    timeNote: "Sneller antwoorden met consistente kwaliteit",
    beforeTitle: "Nu: steeds dezelfde vragen beantwoorden",
    beforePoints: [
      "Medewerkers zoeken antwoorden op in handleidingen, oude mails of bij collega's.",
      "Dringende berichten verdwijnen tussen routinevragen in een gedeelde inbox.",
      "Op piekmomenten lopen reactietijden op en blijft opvolging liggen.",
    ],
    afterTitle: "Straks: slimme sortering en voorgesteld antwoord",
    afterPoints: [
      "Inkomende berichten worden automatisch ingedeeld op onderwerp en urgentie.",
      "AI stelt een passend conceptantwoord op basis van uw eigen kennisbank.",
      "Alleen complexe vragen worden direct met volledige context doorgestuurd.",
    ],
    controlNote: "De toon en inhoud blijven altijd onder controle van uw team.",
  },
  {
    id: "administratie",
    number: "03",
    title: "Documenten & administratie",
    category: "Operatie & finance",
    timeNote: "Minder fouten door directe controle",
    beforeTitle: "Nu: handmatig verwerken tussen systemen",
    beforePoints: [
      "Facturen, pakbonnen of contracten worden stuk voor stuk gelezen en overgezet.",
      "Dezelfde gegevens worden op meerdere plekken opgeslagen en bijgewerkt.",
      "Afwijkende bedragen of dubbele regels vallen vaak pas bij de maandafsluiting op.",
    ],
    afterTitle: "Straks: gestructureerd verwerkt en gecontroleerd",
    afterPoints: [
      "Documenten worden automatisch uitgelezen en gekoppeld aan de juiste relatie.",
      "Gegevens worden eenmalig gecontroleerd en doorgezet naar uw bestaande software.",
      "Bij twijfel of afwijking krijgt u direct een overzichtelijke melding.",
    ],
    controlNote: "U keurt uitzonderingen goed; routinewerk loopt vanzelf door.",
  },
];

export interface SolutionItem {
  number: string;
  title: string;
  description: string;
  deliverable: string;
}

export const solutions: SolutionItem[] = [
  {
    number: "01",
    title: "AI-procesanalyse",
    description:
      "We lopen mee in uw huidige werkwijze en brengen stap voor stap in kaart waar tijd weglekt en waar AI aantoonbaar waarde toevoegt.",
    deliverable: "Concreet overzicht met prioriteiten en verwachte tijdwinst",
  },
  {
    number: "02",
    title: "AI-assistenten & automatisering",
    description:
      "Van het uitwerken van conceptoffertes en samenvattingen tot het voorbereiden van klantantwoorden: AI neemt het terugkerende voorwerk over.",
    deliverable: "Praktische workflows die direct in de dagelijkse praktijk werken",
  },
  {
    number: "03",
    title: "Koppelingen tussen systemen",
    description:
      "Geen los eiland naast uw software. We verbinden AI veilig met de tools die u al gebruikt, zoals CRM, e-mail, boekhouding of ERP.",
    deliverable: "Eén logische gegevensstroom zonder dubbel invoerwerk",
  },
  {
    number: "04",
    title: "Implementatie & teamadoptie",
    description:
      "Een oplossing werkt pas echt als iedereen erop vertrouwt. We richten rechten en controles strak in en begeleiden uw medewerkers op de werkvloer.",
    deliverable: "Duidelijke werkafspraken, uitleg en doorlopende ondersteuning",
  },
];

export const applicationAreas = [
  "Offertevoorbereiding",
  "Klantservice & e-mailtriage",
  "Factuur- & documentverwerking",
  "Interne kennisbank op maat",
  "Rapportages & samenvattingen",
  "Lead-opvolging & CRM-verrijking",
  "Planning & werkbonnen",
  "Kwaliteitscontrole op invoer",
];

export interface ChainStep {
  id: string;
  step: string;
  title: string;
  subtitle: string;
  detail: string;
  highlights: string[];
}

export const chainSteps: ChainStep[] = [
  {
    id: "invoer",
    step: "01",
    title: "Bestaande invoer",
    subtitle: "E-mail, pdf's & systemen",
    detail:
      "We sluiten aan op de plekken waar informatie vandaag al binnenkomt. Uw klanten en leveranciers hoeven hun manier van werken niet aan te passen.",
    highlights: ["E-mail en bijlagen", "Formulieren & CRM", "Pdf's, Word en Excel"],
  },
  {
    id: "ai",
    step: "02",
    title: "AI-voorbereiding",
    subtitle: "Lezen, structureren & voorstellen",
    detail:
      "AI verwerkt de binnenkomende informatie volgens uw bedrijfsregels, herkent patronen en zet een compleet concept of samenvatting klaar.",
    highlights: ["Vaste bedrijfsregels", "Signaleert afwijkingen", "Geen hallucineren bij bedragen"],
  },
  {
    id: "controle",
    step: "03",
    title: "Menselijke controle",
    subtitle: "Uw team houdt de regie",
    detail:
      "Bij belangrijke beslissingen blijft een medewerker altijd eindverantwoordelijk. Controleren en goedkeuren kost seconden in plaats van minuten.",
    highlights: ["Overzichtelijke review", "Uitzonderingen gemarkeerd", "Volledig herleidbaar"],
  },
  {
    id: "actie",
    step: "04",
    title: "Verwerking & opvolging",
    subtitle: "Direct op de juiste plek",
    detail:
      "Na goedkeuring wordt alles automatisch bijgewerkt in uw gekoppelde systemen. Zo sluit elke schakel in uw proces naadloos op de volgende aan.",
    highlights: ["Direct in uw eigen tools", "Geen dubbel overtypwerk", "Meetbare tijdwinst"],
  },
];

export interface ApproachStep {
  number: string;
  title: string;
  duration: string;
  description: string;
}

export const approachSteps: ApproachStep[] = [
  {
    number: "01",
    title: "Kennismaking",
    duration: "30 min",
    description:
      "In een kort gesprek via Google Meet hoort u eerlijk of AI voor uw huidige uitdaging de juiste stap is en waar de snelste kansen liggen.",
  },
  {
    number: "02",
    title: "Procesanalyse & kansenkaart",
    duration: "Week 1–2",
    description:
      "We bekijken één of meerdere bedrijfsprocessen in detail, toetsen de gebruikte data en maken helder welke taken AI kan overnemen of versnellen.",
  },
  {
    number: "03",
    title: "Gerichte pilot",
    duration: "Week 2–4",
    description:
      "Geen maandenlang traject vooraf. We bouwen eerst één concreet onderdeel werkend op, zodat uw team het effect direct in de praktijk ervaart.",
  },
  {
    number: "04",
    title: "Controle & ingebruikname",
    duration: "Week 4–5",
    description:
      "Samen testen we uitzonderingen, borgen we privacy en rechten, en zorgen we dat de oplossing soepel aansluit op uw dagelijkse werkwijze.",
  },
  {
    number: "05",
    title: "Beheer & doorontwikkeling",
    duration: "Doorlopend",
    description:
      "We volgen hoe het proces presteert, scherpen regels waar nodig aan en kijken pas naar een volgende schakel als de eerste zichzelf bewijst.",
  },
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const faqItems: FaqItem[] = [
  {
    question: "Moeten we eerst nieuwe software aanschaffen?",
    answer:
      "Meestal niet. We bouwen juist rondom de systemen die u al gebruikt, zoals Microsoft 365, Google Workspace, uw CRM of boekhoudpakket. Zo blijft de verandering voor uw team klein en het resultaat direct merkbaar.",
  },
  {
    question: "Hoe veilig zijn onze bedrijfs- en klantgegevens?",
    answer:
      "Veiligheid en privacy (AVG) vormen het uitgangspunt van elk ontwerp. We werken met zakelijke AI-omgevingen waarbij uw gegevens niet worden gebruikt om publieke modellen te trainen, en we richten duidelijke toegangsrechten in.",
  },
  {
    question: "Neemt AI het werk van onze medewerkers over?",
    answer:
      "AI neemt vooral het terugkerende voorwerk over: gegevens uitzoeken, sorteren, samenvatten en concepten klaarzetten. Uw medewerkers blijven de controle houden, maken het verschil bij klanten en houden tijd over voor werk waar échte aandacht nodig is.",
  },
  {
    question: "We weten nog niet precies waar AI bij ons helpt. Heeft een gesprek dan zin?",
    answer:
      "Juist dan. Tijdens een vrijblijvende kennismaking van 30 minuten kijken we samen naar een paar herkenbare knelpunten in uw dagelijkse werk. U krijgt meteen eerlijk advies — ook als een simpele automatisering zonder AI beter past.",
  },
  {
    question: "Hoe snel zien we resultaat?",
    answer:
      "We kiezen bewust voor kleine, overzichtelijke eerste stappen. Daardoor staat een eerste werkende pilot vaak binnen enkele weken en ziet u snel hoeveel tijd er wekelijks wordt teruggewonnen voordat u verder opschaalt.",
  },
];
