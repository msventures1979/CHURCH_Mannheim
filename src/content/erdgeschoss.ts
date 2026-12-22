// Seite „Erdgeschoss“ – Büro-/Studiofläche im Kirchenraum, Mietersuche.
// Im Menü („Büro mieten“), aber nicht in der Sitemap (noindex): Die Seite wird gezielt verlinkt
// (LinkedIn, Instagram, Netzwerk). Zum öffentlichen Schalten: robots in page.tsx auf index setzen.
// Ohne Code-Kenntnisse änderbar.

export const erdgeschoss = {
  interest: "Büro im Erdgeschoss",

  meta: {
    title: "Ein Raum sucht seinen Mieter – Erdgeschoss der CHURCH. Mannheim",
    description:
      "Rund 150 m² Kirchenraum von 1893 im Turley-Quartier Mannheim mit Designküche – für ein Architekturbüro, Designstudio oder eine Agentur.",
  },

  hero: {
    eyebrow: "Erdgeschoss zu vermieten",
    title: "Ein Raum sucht seinen Mieter.",
    text: "Das Erdgeschoss der CHURCH.: rund 150 m² Kirchenraum in einer Kapelle von 1893, mit Buntglasfenstern, Kronleuchtern und offener Designküche. Kein Büro von der Stange – ein Ort, an dem man jeden Tag gerne arbeitet und Kunden empfängt.",
    cta: "Kennenlernen",
    imageAlt: "Blick in den Kirchenraum im Erdgeschoss der CHURCH. Mannheim",
  },

  facts: [
    { value: "ca. 150 m²", label: "Kirchenraum" },
    { value: "1893", label: "Baujahr" },
    { value: "inkl.", label: "Designküche" },
    { value: "2.000 €", label: "netto kalt / Monat" },
  ],

  space: {
    eyebrow: "Der Raum",
    headline: "Ein Saal, keine Bürofläche.",
    paragraphs: [
      "Der Raum misst rund 10 × 15 Meter und ist komplett offen: Buntglasfenster, Kronleuchter, sichtbare Stahlträger und viel Tageslicht. Vorne am Eingang liegt die offene Designküche – mit Geschirrspüler, Kühl- und Weinkühlschränken, Gas-Kochfeld und Kaffeemaschine.",
      "Wie ihr den Raum einrichtet, entscheidet ihr: Studio, Atelier, Showroom oder alles zusammen. Die Kapelle ist denkmalgeschützt, ihr Charakter bleibt – genau das macht sie aus.",
    ],
    features: [
      "Denkmalgeschützte Kapelle von 1893",
      "Originale Buntglasfenster",
      "Offener Raum, ca. 10 × 15 m",
      "Designküche inklusive",
      "Stellplätze an der Kapelle",
      "Coworking-Gemeinschaft im Obergeschoss",
      "Turley-Quartier, Neckarstadt-Ost",
    ],
  },

  who: {
    eyebrow: "Wen wir suchen",
    headline: "Menschen, die diesen Raum zu schätzen wissen.",
    text: "Wir vermieten nicht an das erste Unternehmen, das eine Fläche braucht. Wir suchen einen Mieter, der zu uns und zum Haus passt – und der den Raum nicht trotz, sondern wegen seiner Geschichte will.",
    points: [
      { title: "Architektur & Design", text: "Ein Büro oder Studio, das Räume liest – und Kunden zeigen will, wofür es steht." },
      { title: "Agenturen & Kreative", text: "Ein Team, das an einem besonderen Ort besser arbeitet als im Bürokomplex." },
      { title: "Manufaktur & Showroom", text: "Eine Marke, die Produkte zeigen und Menschen empfangen möchte." },
    ],
  },

  house: {
    eyebrow: "Das Haus",
    headline: "Nicht allein unter einem Dach.",
    text: "Im Obergeschoss arbeitet unsere Coworking-Gemeinschaft aus Gründern, Kreativen und Machern. Die CHURCH. lebt vom Miteinander – wer hier einzieht, wird Teil davon. Die Kapelle liegt in der Turleystraße 36 im Turley-Quartier, der Herzogenriedpark ist um die Ecke, die Innenstadt in wenigen Minuten erreichbar.",
  },

  terms: {
    eyebrow: "Konditionen",
    headline: "Klar und einfach.",
    items: [
      { label: "Fläche", value: "ca. 150 m² im Erdgeschoss" },
      { label: "Miete", value: "ca. 2.000 € netto kalt im Monat, Designküche inklusive" },
      { label: "Nebenkosten", value: "Vorauszahlung ca. 3 €/m² im Monat, inklusive Heizung" },
      { label: "Stellplätze", value: "direkt an der Kapelle, 50 € im Monat je Stellplatz" },
      { label: "Bezug", value: "nach Absprache, gern ab Frühjahr 2027" },
      { label: "Details", value: "besprechen wir persönlich beim Kennenlernen" },
    ],
  },

  form: {
    eyebrow: "Kennenlernen",
    headline: "Erzähl uns, wer du bist.",
    text: "Ein paar Zeilen genügen: wer ihr seid, was ihr macht und was ihr in der CHURCH. vorhabt. Wir melden uns und zeigen euch den Raum.",
    messageLabel: "Wer seid ihr und was habt ihr vor?",
    messagePlaceholder: "Euer Büro oder Studio, Teamgröße, Nutzung, gewünschter Einzug …",
    submit: "Nachricht senden",
    successTitle: "Danke für eure Nachricht!",
    successText:
      "Wir haben eure Anfrage erhalten und melden uns persönlich, um einen Termin für eine Besichtigung zu finden.",
  },
};
