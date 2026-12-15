/**
 * The single source for facts about the studio: zones, prices, bundles. Source: the 2025 site
 * (legacy/src/components/sections/pricing). Owner, address, phone and e-mail are left out on purpose: this is a public
 * demo, not the studio's official site. So are its claims (certificates, customer numbers, permanence), which nobody
 * has confirmed.
 */
export const studio = {
  name: "Atiye Beauty Studio",
  kind: "Laser-Haarentfernung für Frauen und Männer",
  demo: {
    notice: "Demo, kein offizieller Auftritt",
    author: "Ugur Özdamar",
    authorUrl: "https://uguroezdamar.com",
    imprintUrl: "https://uguroezdamar.com/de/imprint",
    privacyUrl: "https://uguroezdamar.com/de/privacy",
  },
} as const;

export const regions = ["Gesicht", "Oberkörper", "Arme", "Rücken und Po", "Intimbereich und Beine"] as const;

export interface Zone {
  id: string;
  name: string;
  region: (typeof regions)[number];
  /** Euro per session, as listed on the 2025 site. */
  price: number;
  /** The list says "ab": the price depends on the size of the area. */
  from?: true;
}

export const zones = [
  { id: "augenbrauen", name: "Augenbrauen", region: "Gesicht", price: 25 },
  { id: "oberlippe", name: "Oberlippe", region: "Gesicht", price: 25 },
  { id: "wangen", name: "Wangen", region: "Gesicht", price: 35 },
  { id: "koteletten", name: "Koteletten", region: "Gesicht", price: 30 },
  { id: "kinn", name: "Kinn", region: "Gesicht", price: 30 },
  { id: "ohren", name: "Ohren", region: "Gesicht", price: 30 },
  { id: "hals", name: "Hals", region: "Oberkörper", price: 35 },
  { id: "dekollete", name: "Dekolleté", region: "Oberkörper", price: 50, from: true },
  { id: "brust", name: "Brust", region: "Oberkörper", price: 120 },
  { id: "brustwarzen", name: "Brustwarzen", region: "Oberkörper", price: 30 },
  { id: "bauch", name: "Bauch", region: "Oberkörper", price: 120, from: true },
  { id: "achseln", name: "Achseln", region: "Arme", price: 80 },
  { id: "oberarme", name: "Oberarme", region: "Arme", price: 120 },
  { id: "unterarme", name: "Unterarme", region: "Arme", price: 120 },
  { id: "haende", name: "Hände", region: "Arme", price: 45 },
  { id: "nacken", name: "Nacken", region: "Rücken und Po", price: 45 },
  { id: "schultern", name: "Schultern", region: "Rücken und Po", price: 90 },
  { id: "ruecken", name: "Rücken", region: "Rücken und Po", price: 200 },
  { id: "po", name: "Po", region: "Rücken und Po", price: 70 },
  { id: "intim", name: "Bikini und Intimbereich", region: "Intimbereich und Beine", price: 75 },
  { id: "oberschenkel", name: "Oberschenkel", region: "Intimbereich und Beine", price: 150 },
  { id: "unterschenkel", name: "Unterschenkel", region: "Intimbereich und Beine", price: 130 },
  { id: "fuesse", name: "Füße", region: "Intimbereich und Beine", price: 50 },
] as const satisfies readonly Zone[];

export type ZoneId = (typeof zones)[number]["id"];
export type Group = "frauen" | "maenner";

export interface Bundle {
  id: string;
  name: string;
  price: number;
  zones: readonly ZoneId[];
  /** Offered to one group only; without it, to everyone. */
  group?: Group;
}

// What "Gesicht komplett" covers is not written down on the 2025 site; these five are the demo's reading.
const face: readonly ZoneId[] = ["augenbrauen", "oberlippe", "wangen", "koteletten", "kinn"];
const womenBase: readonly ZoneId[] = ["achseln", "bauch", "intim", "brustwarzen", "fuesse", ...face, "ruecken"];
const menBase: readonly ZoneId[] = ["augenbrauen", "hals", "nacken", "oberarme", "wangen"];

/**
 * Combined prices. The women's packages 4 and 5 of the 2025 site are missing: they list the same zones as package 3 at
 * a higher price, probably a copying mistake the studio would have to settle.
 */
export const bundles: readonly Bundle[] = [
  { id: "gesicht", name: "Gesicht komplett", price: 90, zones: face },
  { id: "arme", name: "Arme komplett", price: 120, zones: ["oberarme", "unterarme"] },
  { id: "beine", name: "Beine komplett", price: 250, zones: ["oberschenkel", "unterschenkel"] },
  { id: "ruecken-schultern", name: "Rücken mit Schultern", price: 250, zones: ["ruecken", "schultern"] },
  { id: "f1", name: "Paket 1", group: "frauen", price: 245, zones: [...womenBase, "oberarme", "unterarme", "haende"] },
  { id: "f2", name: "Paket 2", group: "frauen", price: 290, zones: [...womenBase, "unterschenkel"] },
  { id: "f3", name: "Paket 3", group: "frauen", price: 299, zones: [...womenBase, "oberschenkel"] },
  { id: "m1", name: "Paket 1", group: "maenner", price: 300, zones: [...menBase, "bauch", "brust", "schultern"] },
  { id: "m2", name: "Paket 2", group: "maenner", price: 300, zones: [...menBase, "ruecken", "schultern"] },
  { id: "m3", name: "Paket 3", group: "maenner", price: 490, zones: [...menBase, "bauch", "brust", "ruecken", "schultern"] },
];

/** The order of an appointment, after the 2025 site. No promise about the result. */
export const steps = [
  { title: "Beratung", text: "Das Studio sieht sich Haut und Haare an und bespricht mit Ihnen, welche Stellen sinnvoll sind." },
  { title: "Rasieren", text: "Ein bis zwei Tage vorher rasieren Sie die Stellen zu Hause. Nicht wachsen oder zupfen." },
  { title: "Behandlung", text: "Kleine Stellen wie die Oberlippe dauern wenige Minuten, Beine eher eine Dreiviertelstunde." },
  { title: "Schonen", text: "Danach einige Wochen keine Sonne und kein Solarium auf die behandelten Stellen." },
] as const;
