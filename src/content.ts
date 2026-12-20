export type Lang = "de" | "en";

type KV = { k: string; v: string };
type TitleDesc = { title: string; desc: string };

export interface Dictionary {
  nav: {
    items: { label: string; href: string }[];
    phone: string;
    cta: string;
  };
  hero: {
    eyebrow: string;
    headlineLine1: string;
    headlineLine2: string;
    description: string;
    ctaPrimary: string;
    ctaSecondary: string;
    liveLabel: string;
    stages: string[];
    steps: string[];
    trust: KV[];
  };
  portfolio: {
    eyebrow: string;
    headline: string;
    supporting: string;
    services: {
      index: string;
      label: string;
      title: string;
      description: string;
      cta: string;
    }[];
  };
  discovery: {
    eyebrow: string;
    items: { title: string; href: string }[];
  };
  selector: {
    eyebrow: string;
    headline: string;
    description: string;
    options: TitleDesc[];
    resultHeading: string;
    overviewTitle: string;
    overview: KV[];
    defaultMessage: string;
  };
  stats: {
    eyebrow: string;
    headline: string;
    items: { value: number; suffix: string; label: string }[];
  };
  testimonials: {
    eyebrow: string;
    headline: string;
    items: { quote: string; name: string; company: string }[];
  };
  niederlassungen: {
    eyebrow: string;
    headline: string;
    cities: string[];
    description: string;
  };
  contact: {
    headline: string;
    description: string;
    phoneLabel: string;
    phone: string;
    emailCta: string;
    mailto: string;
    contactPerson: string;
  };
  footer: {
    brand: string;
    tagline: string;
    niederlassungenLabel: string;
    cities: string;
    serviceLine: string;
    website: string;
    legal: string[];
    rights: string;
  };
}

export const dictionary: Record<Lang, Dictionary> = {
  de: {
    nav: {
      items: [
        { label: "Portfolio", href: "#portfolio" },
        { label: "Leistungsübersicht", href: "#leistungen" },
        { label: "Kundenstimmen", href: "#kundenstimmen" },
        { label: "Referenzen", href: "#referenzen" },
        { label: "Niederlassungen", href: "#niederlassungen" },
        { label: "Kontakt", href: "#kontakt" },
      ],
      phone: "0800 9 68 68 68",
      cta: "Angebot anfragen",
    },
    hero: {
      eyebrow: "SEIT 35 JAHREN · TRANSPORT · FULFILLMENT · ISO 9001",
      headlineLine1: "Wir finden",
      headlineLine2: "einen Weg.",
      description:
        "Seit 35 Jahren bringen wir klassische Transporte zuverlässig ans Ziel, deutschlandweit und europaweit. Heute bieten wir außerdem Fulfillment-Lösungen und Sonderlösungen für alles, was nicht von der Stange ist. Klicken Sie sich durch: Jede Leistung wird live erklärt.",
      ctaPrimary: "Passende Leistung finden",
      ctaSecondary: "Unser Portfolio",
      liveLabel: "Live: Ein Expressauftrag",
      stages: ["Anfrage", "Abholung", "Unterwegs", "Empfänger"],
      steps: [
        "Anfrage per Telefon, Mail oder Kundencenter.",
        "Rückruf und individuelle Planung.",
        "Kurier holt bei Ihnen ab.",
        "Direkt unterwegs, live verfolgbar.",
        "Zugestellt, Benachrichtigung an Sie.",
      ],
      trust: [
        { k: "ISO 9001", v: "Zertifiziertes Qualitätsmanagement, 24/7 erreichbar." },
        { k: "Deutschlandweit", v: "Service in ganz Deutschland, 4 Niederlassungen." },
        { k: "Europaweit", v: "Transporte aus Deutschland in ganz Europa." },
        { k: "35 Jahre", v: "Erfahrung mit klassischen Transporten." },
      ],
    },
    portfolio: {
      eyebrow: "UNSER PORTFOLIO",
      headline: "Klassische Transporte. Fulfillment. Und alles, was nicht von der Stange ist.",
      supporting: "35 Jahre klassische Transporte, zuverlässig und persönlich.",
      services: [
        {
          index: "01",
          label: "01 · UNSER KERN SEIT 35 JAHREN",
          title: "Klassische Transporte",
          description:
            "Expresskurier, Direkt- und Eiltransporte, Overnight und feste Touren. Das machen wir seit 35 Jahren, und darauf können Sie sich verlassen.",
          cta: "Mehr erfahren ↓",
        },
        {
          index: "02",
          label: "02 · ALLES AUS EINER HAND",
          title: "Fulfillment-Lösungen",
          description:
            "Lagerung, Kommissionierung, Verpackung, Versand und Retouren. Sie lagern so viel aus, wie Sie möchten, und wir wachsen mit Ihrem Volumen.",
          cta: "Mehr erfahren ↓",
        },
        {
          index: "03",
          label: "03 · WIR FINDEN EINEN WEG",
          title: "Sonderlösungen",
          description:
            "Gefahrgut, Baustellenlogistik, IT-Rollouts, Fahrzeugüberführungen, Messen und Saisonspitzen: Wenn es knifflig wird, entwickeln wir die passende Lösung.",
          cta: "Beispiele ansehen ↓",
        },
      ],
    },
    discovery: {
      eyebrow: "MEHR ENTDECKEN",
      items: [
        { title: "So funktioniert's", href: "#leistungen" },
        { title: "Niederlassungen", href: "#niederlassungen" },
        { title: "Warum Flexpress", href: "#kundenstimmen" },
      ],
    },
    selector: {
      eyebrow: "LEISTUNGSÜBERSICHT",
      headline: "Welche Anforderungen haben Sie?",
      description:
        "Wählen Sie die für Ihr Unternehmen relevanten Themen. Rechts sehen Sie die passenden Leistungen von Flexpress.",
      options: [
        { title: "Express- und Eiltransporte", desc: "Zeitkritische Sendungen am selben Tag." },
        { title: "Overnight-Zustellung", desc: "Lieferung zum nächsten Arbeitsbeginn." },
        { title: "Regelmäßige Touren", desc: "Filial-, Labor- oder Baustellenbelieferung." },
        { title: "Lager, Fulfillment und Retouren", desc: "Lagerung, Kommissionierung, Versand, Rücksendungen." },
        { title: "Post- und Dokumentenlogistik", desc: "Geschäftspost, Akten, Ausschreibungsunterlagen." },
        { title: "Sonderlösungen und Saisongeschäft", desc: "Gefahrgut, Rollouts, Messen, Spitzenzeiten." },
      ],
      resultHeading: "PASSENDE LEISTUNGEN",
      overviewTitle: "Flexpress auf einen Blick:",
      overview: [
        { k: "35 Jahre", v: "Erfahrung mit klassischen Transporten." },
        { k: "ISO 9001", v: "Zertifiziertes Qualitätsmanagement." },
        { k: "4", v: "Niederlassungen, Service deutschland- und europaweit." },
        { k: "24/7", v: "Erreichbar unter 0800 9 68 68 68 (gebührenfrei)." },
      ],
      defaultMessage:
        "Wählen Sie links ein oder mehrere Themen, um die passenden Leistungen zu sehen.",
    },
    stats: {
      eyebrow: "FLEXPRESS IN ZAHLEN",
      headline: "Darauf vertrauen unsere Kunden.",
      items: [
        { value: 35, suffix: "", label: "Jahre klassische Transporte." },
        { value: 140000, suffix: "+", label: "Aufträge in den letzten 12 Monaten." },
        { value: 260, suffix: "+", label: "Aktive Kuriere im Einsatz." },
        { value: 99, suffix: " %", label: "Pünktliche Zustellungen." },
      ],
    },
    testimonials: {
      eyebrow: "KUNDENSTIMMEN",
      headline: "Das sagen unsere Kunden.",
      items: [
        {
          quote:
            "Zum Jahresende geht es bei uns ums Silvesterfeuerwerk. Ein klassisches Saisongeschäft! Die Auslieferung an die Privatkunden muss punktgenau in einem sehr kleinen Zeitfenster erfolgen – und das flächendeckend in ganz Deutschland! Seit mehr als zehn Jahren stellt Flexpress die notwendigen Kapazitäten zuverlässig zur Verfügung.",
          name: "Jan-Florian Graf von Bothmer",
          company: "pyroland",
        },
        {
          quote:
            "Durch Flexpress haben wir eine optimale, flächendeckende Zustellmöglichkeit für unsere Onlinekunden gefunden – und das von 140 Gartencenter-Standorten aus. Das gesamte Lösungspaket bietet uns eine flexible Logistik und sorgt für eine hohe Zufriedenheit bei unseren Kunden.",
          name: "Dehner Gartencenter",
          company: "",
        },
        {
          quote:
            "Wir arbeiten für Kunden, die unter Zeitdruck stehen – da brauchen wir einen Kurierdienstleister als Partner, der dieses Leistungsversprechen ebenfalls erfüllt! Auf Flexpress können wir uns in Bezug auf Geschwindigkeit verlassen.",
          name: "Thomas Winkler",
          company: "ZeitDruck Gesellschaft für Digital- & Offsetdruck mbH",
        },
        {
          quote:
            "24/7 erreichbar und buchbar – das ist für uns als Agentur besonders wichtig. Flexpress ist für uns der ideale Partner.",
          name: "Pia Pötting",
          company: "information design",
        },
      ],
    },
    niederlassungen: {
      eyebrow: "NIEDERLASSUNGEN",
      headline: "Vier Standorte. Ein Versprechen.",
      cities: ["Berlin", "Braunschweig", "Hamburg", "Hannover"],
      description: "Service deutschland- und europaweit.",
    },
    contact: {
      headline: "Lassen Sie uns Ihren Weg finden.",
      description:
        "Erzählen Sie uns, was bewegt werden muss. Sie erhalten schnell ein individuelles Angebot, persönlich abgestimmt.",
      phoneLabel: "Telefon",
      phone: "0800 9 68 68 68",
      emailCta: "Angebot per E-Mail anfragen",
      mailto: "mailto:g.singh@flexpress.info?subject=Anfrage%20Flexpress",
      contactPerson: "Ihr Ansprechpartner: Gurneet Singh · g.singh@flexpress.info",
    },
    footer: {
      brand: "FLEXPRESS Deutschland GmbH",
      tagline: "Seit 35 Jahren Transport & Logistik · ISO 9001",
      niederlassungenLabel: "Niederlassungen:",
      cities: "Berlin · Braunschweig · Hamburg · Hannover",
      serviceLine: "Service deutschland- und europaweit.",
      website: "https://www.flexpress-kurierdienst.de/",
      legal: ["Impressum", "Datenschutz", "AGB"],
      rights: `© ${new Date().getFullYear()} Flexpress Deutschland GmbH`,
    },
  },
  en: {
    nav: {
      items: [
        { label: "Portfolio", href: "#portfolio" },
        { label: "Services", href: "#leistungen" },
        { label: "Testimonials", href: "#kundenstimmen" },
        { label: "References", href: "#referenzen" },
        { label: "Locations", href: "#niederlassungen" },
        { label: "Contact", href: "#kontakt" },
      ],
      phone: "0800 9 68 68 68",
      cta: "Request a quote",
    },
    hero: {
      eyebrow: "35 YEARS · TRANSPORT · FULFILLMENT · ISO 9001",
      headlineLine1: "We find",
      headlineLine2: "a way.",
      description:
        "For 35 years we've delivered classic transport reliably, across Germany and Europe. Today we also offer fulfillment solutions and special solutions for everything off the beaten path. Click through: every service, explained live.",
      ctaPrimary: "Find the right service",
      ctaSecondary: "Our portfolio",
      liveLabel: "Live: an express order",
      stages: ["Request", "Pickup", "En route", "Recipient"],
      steps: [
        "Request by phone, email or customer portal.",
        "Callback and individual planning.",
        "Courier picks up at your location.",
        "On the road, trackable live.",
        "Delivered, with notification to you.",
      ],
      trust: [
        { k: "ISO 9001", v: "Certified quality management, reachable 24/7." },
        { k: "Nationwide", v: "Service across Germany, 4 locations." },
        { k: "Europe-wide", v: "Transports from Germany across Europe." },
        { k: "35 years", v: "Experience with classic transport." },
      ],
    },
    portfolio: {
      eyebrow: "OUR PORTFOLIO",
      headline: "Classic transport. Fulfillment. And everything off the beaten path.",
      supporting: "35 years of classic transport — reliable and personal.",
      services: [
        {
          index: "01",
          label: "01 · OUR CORE FOR 35 YEARS",
          title: "Classic transport",
          description:
            "Express courier, direct and urgent transport, overnight and fixed routes. We've done this for 35 years, and you can rely on it.",
          cta: "Learn more ↓",
        },
        {
          index: "02",
          label: "02 · EVERYTHING FROM ONE SOURCE",
          title: "Fulfillment solutions",
          description:
            "Storage, picking, packaging, shipping and returns. Outsource as much as you like — we grow with your volume.",
          cta: "Learn more ↓",
        },
        {
          index: "03",
          label: "03 · WE FIND A WAY",
          title: "Special solutions",
          description:
            "Hazardous goods, construction-site logistics, IT rollouts, vehicle transfers, trade fairs and seasonal peaks: when it gets tricky, we build the right solution.",
          cta: "See examples ↓",
        },
      ],
    },
    discovery: {
      eyebrow: "DISCOVER MORE",
      items: [
        { title: "How it works", href: "#leistungen" },
        { title: "Locations", href: "#niederlassungen" },
        { title: "Why Flexpress", href: "#kundenstimmen" },
      ],
    },
    selector: {
      eyebrow: "SERVICE OVERVIEW",
      headline: "What do you need?",
      description:
        "Select the topics relevant to your business. On the right you'll see the matching Flexpress services.",
      options: [
        { title: "Express and urgent transport", desc: "Time-critical same-day shipments." },
        { title: "Overnight delivery", desc: "Delivery by the next business morning." },
        { title: "Regular routes", desc: "Branch, lab or construction-site deliveries." },
        { title: "Storage, fulfillment and returns", desc: "Storage, picking, shipping, returns." },
        { title: "Mail and document logistics", desc: "Business mail, files, tender documents." },
        { title: "Special solutions and seasonal business", desc: "Hazardous goods, rollouts, trade fairs, peak times." },
      ],
      resultHeading: "MATCHING SERVICES",
      overviewTitle: "Flexpress at a glance:",
      overview: [
        { k: "35 years", v: "Experience with classic transport." },
        { k: "ISO 9001", v: "Certified quality management." },
        { k: "4", v: "Locations, service across Germany and Europe." },
        { k: "24/7", v: "Reachable at 0800 9 68 68 68 (toll-free)." },
      ],
      defaultMessage: "Select one or more topics on the left to see matching services.",
    },
    stats: {
      eyebrow: "FLEXPRESS IN NUMBERS",
      headline: "What our customers rely on.",
      items: [
        { value: 35, suffix: "", label: "Years of classic transport." },
        { value: 140000, suffix: "+", label: "Orders in the last 12 months." },
        { value: 260, suffix: "+", label: "Active couriers on the road." },
        { value: 99, suffix: " %", label: "On-time deliveries." },
      ],
    },
    testimonials: {
      eyebrow: "TESTIMONIALS",
      headline: "What our customers say.",
      items: [
        {
          quote:
            "At year's end, it's all about New Year's Eve fireworks for us — classic seasonal business! Delivery to private customers has to land exactly within a very small time window, across the whole of Germany. For more than ten years, Flexpress has reliably provided the capacity we need.",
          name: "Jan-Florian Graf von Bothmer",
          company: "pyroland",
        },
        {
          quote:
            "Through Flexpress we found an optimal, nationwide delivery solution for our online customers — from 140 garden-centre locations. The whole package gives us flexible logistics and keeps our customers highly satisfied.",
          name: "Dehner Gartencenter",
          company: "",
        },
        {
          quote:
            "We work for clients under time pressure, so we need a courier partner who delivers on that same promise. We can rely on Flexpress when it comes to speed.",
          name: "Thomas Winkler",
          company: "ZeitDruck Gesellschaft für Digital- & Offsetdruck mbH",
        },
        {
          quote:
            "Reachable and bookable 24/7 — that matters enormously to us as an agency. Flexpress is the ideal partner for us.",
          name: "Pia Pötting",
          company: "information design",
        },
      ],
    },
    niederlassungen: {
      eyebrow: "LOCATIONS",
      headline: "Four locations. One promise.",
      cities: ["Berlin", "Braunschweig", "Hamburg", "Hannover"],
      description: "Service across Germany and Europe.",
    },
    contact: {
      headline: "Let's find your way.",
      description:
        "Tell us what needs to move. You'll quickly receive an individual quote, tailored to you personally.",
      phoneLabel: "Phone",
      phone: "0800 9 68 68 68",
      emailCta: "Request a quote by email",
      mailto: "mailto:g.singh@flexpress.info?subject=Inquiry%20Flexpress",
      contactPerson: "Your contact: Gurneet Singh · g.singh@flexpress.info",
    },
    footer: {
      brand: "FLEXPRESS Deutschland GmbH",
      tagline: "35 years of transport & logistics · ISO 9001",
      niederlassungenLabel: "Locations:",
      cities: "Berlin · Braunschweig · Hamburg · Hannover",
      serviceLine: "Service across Germany and Europe.",
      website: "https://www.flexpress-kurierdienst.de/",
      legal: ["Legal notice", "Privacy", "Terms"],
      rights: `© ${new Date().getFullYear()} Flexpress Deutschland GmbH`,
    },
  },
};
