// The Gold Thread — one story told across twelve paintings.
// Order here is story order, not the order they were painted in.
// w/h are each file's real pixel size (cropped to the bare canvas, no
// frames) so the site never crops the work.

export const story = {
  title: ["The Gold", "Thread"],
  lede: "Every daughter is handed something to carry. Hers was a single thread of gold — and this is where it led her.",
  gate: ["Will you follow", "the thread?"],
  gateWait: "Take your time. The thread will wait.",
  ending: ["The thread ends here.", "The paintings remain."]
};

export const acts = [
  { id: "home", numeral: "I", title: ["The", "Gift"], line: "It begins on a yellow street, with something pressed into a small hand." },
  { id: "noise", numeral: "II", title: ["The", "Noise"], line: "Far from home, everything spoke at once." },
  { id: "dark", numeral: "III", title: ["The", "Dark"], line: "She went down where no one could watch her." },
  { id: "bloom", numeral: "IV", title: ["The", "Bloom"], line: "She came back wearing only what had grown." }
];

// One piece of music per act — all freely licensed recordings (see footer).
export const score = {
  home: { src: "/audio/act-1-home.mp3", piece: "Debussy — Reflets dans l'eau" },
  noise: { src: "/audio/act-2-noise.mp3", piece: "Chopin — Prelude in D minor, Op. 28 No. 24" },
  dark: { src: "/audio/act-3-dark.mp3", piece: "Debussy — La Cathédrale engloutie" },
  bloom: { src: "/audio/act-4-bloom.mp3", piece: "Debussy — Clair de lune" }
};

export const paintings = [
  {
    act: "home", file: "painting-03.jpg", w: 1426, h: 1012, glow: "#e0b21f",
    title: "The Street Vendor", size: "40 × 50 cm", year: "",
    verse: "A yellow wall. Two blue shutters. Every morning a woman passed beneath them with the whole day balanced on one shoulder — rice on one side, tomorrow on the other. Her daughter watched, and learned that love is something you carry without ever setting it down."
  },
  {
    act: "home", file: "painting-02.jpg", w: 1134, h: 1590, glow: "#a9a9a9",
    title: "Lotus, in Grey and Gold", size: "50 × 60 cm", year: "",
    verse: "At dawn her mother led her to the pond. Look, she said — out of the mud, this. Then she pressed a single thread of gold into the girl's palm and closed her fingers over it. Keep it clean. Keep it for when you are far away."
  },
  {
    act: "home", file: "painting-01.jpg", w: 1290, h: 1290, glow: "#c9a14a",
    title: "Gilded Crown", size: "25 × 25 cm", year: "2021",
    verse: "Far away came, in another country, in another language. Strangers saw the gold and made a crown of it, and the gold, pleased to be admired, ran down her brow and into her eyes. She smiled for them. She could no longer see."
  },
  {
    act: "noise", file: "painting-05.jpg", w: 886, h: 1496, glow: "#7b5fc0",
    title: "Gold over Violet", size: "30 × 40 cm", year: "",
    verse: "The thread began to unspool on its own. Gold over every violet evening — gold on the rent, on the forms at the border, on the letters home that said everything is fine. It dripped until there was no dark place left to rest."
  },
  {
    act: "noise", file: "painting-11.jpg", w: 956, h: 1576, glow: "#e0661f",
    title: "Falling Eyes", size: "40 × 60 cm", year: "2021",
    verse: "And then the watching. Eyes ripened along the ceiling of every room she entered and hung there, heavy, weighing her accent, her shoes, her smile — and dropped, one by one, into the blue, waiting for her to slip."
  },
  {
    act: "noise", file: "painting-15.jpg", w: 1080, h: 1500, glow: "#2bd9a8",
    title: "ADHD", size: "30 × 40 cm", year: "",
    verse: "Then everything spoke at once. Flowers grew eyes. A clown played the accordion of her ribs. A regatta of thoughts raced across her chest and not one of them would drop anchor. She tore faces from magazines and pasted them over the noise, hoping one would fit."
  },
  {
    act: "dark", file: "painting-13.jpg", w: 1111, h: 1600, glow: "#d4582a",
    title: "Duality", size: "40 × 50 cm", year: "2020",
    verse: "So she cut herself in two. One half for daylight — warm, agreeable, easy to hold. One half for the night — sharp-eared, cold-lipped, a stranger even to her. Other lives floated past like soap bubbles. Neither half would look the other in the eye."
  },
  {
    act: "dark", file: "painting-09.jpg", w: 1144, h: 1582, glow: "#6a6fd0",
    title: "Bloom in the Dark", size: "40 × 60 cm", year: "",
    verse: "Long ago a hand had been laid across her face to keep her quiet. She had forgotten it was there. Down in the dark, where no one was watching, small white flowers found the gaps between its fingers — and grew straight through."
  },
  {
    act: "dark", file: "painting-16.jpg", w: 1117, h: 1500, glow: "#3a44c8",
    title: "Whale Shark", size: "50 × 60 cm", year: "2026",
    verse: "Then something vast rose beneath her — slow, unhurried, flecked with the same old gold. Not a crown. Gold worn as skin, as weather, as light that belonged to it. She held on, and it carried her up."
  },
  {
    act: "bloom", file: "painting-17.jpg", w: 1350, h: 1650, glow: "#2fc1d0",
    title: "Birdman", size: "45 × 55 cm", year: "2026",
    verse: "On the shore stood another who had been crowned: a bird behind two gold blinders, flowers heavy on his head. He had chosen to keep them. A butterfly waited at his feet, patient as morning — and she understood that gold is only a weight until you choose it."
  },
  {
    act: "bloom", file: "painting-12.jpg", w: 1292, h: 1568, glow: "#2c74bc",
    title: "She Blooms", size: "40 × 50 cm", year: "",
    verse: "So she gave the thread back to the water and grew branches instead. Blossoms covered her eyes again — but this time she had closed them herself, to listen to what was growing."
  },
  {
    act: "bloom", file: "painting-14.jpg", w: 1200, h: 1600, glow: "#8fb8d8",
    title: "Flower Crown", size: "25 × 30 cm", year: "",
    verse: "And then she looked up. Unmasked, ungilded, a long way from the yellow street and somehow standing on it again — wearing only what had grown."
  },
  // Sold works — not part of the story, shown in the collection only
  // (act: null keeps them out of the chapters).
  { act: null, status: "sold", file: "painting-04.jpg", w: 1574, h: 1316, title: "Cosmic Octopus", size: "25 × 30 cm", year: "" },
  { act: null, status: "sold", file: "painting-06.jpg", w: 1200, h: 1600, title: "The Hourglass", size: "25 × 30 cm", year: "2023" },
  { act: null, status: "sold", file: "painting-07.jpg", w: 1281, h: 1498, title: "Undine", size: "50 × 50 cm", year: "2020" },
  { act: null, status: "sold", file: "painting-08.jpg", w: 1341, h: 1600, title: "Kitsune and Blossoms", size: "20 × 30 cm", year: "" },
  { act: null, status: "sold", file: "painting-10.jpg", w: 960, h: 1464, title: "Savanna of the Mind", size: "50 × 60 cm", year: "" }
].map((p, i) => ({
  // Defaults — set price (a number, in euros) or status ("available" |
  // "reserved" | "sold") on any painting above to override.
  price: null, status: "available", medium: "Acrylic on canvas",
  ...p, n: i + 1, src: "/images/" + p.file
}));

export const N = paintings.length;
export const storyPaintings = paintings.filter((p) => p.act);
export const STORY_N = storyPaintings.length;

export const ROMAN = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII", "XIII", "XIV", "XV", "XVI", "XVII", "XVIII", "XIX", "XX"];

const WORDS = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve",
  "thirteen", "fourteen", "fifteen", "sixteen", "seventeen", "eighteen", "nineteen", "twenty"];
const word = (n) => WORDS[n] || String(n);
export const countWord = word(N);
export const storyWord = word(STORY_N);

export const metaLine = (p) => [p.medium, p.size, p.year].filter(Boolean).join(" · ");

// "40 × 50 cm" → "15¾ × 19¾ in", to the nearest quarter inch
const QUARTERS = ["", "¼", "½", "¾"];
const toIn = (cm) => {
  const q = Math.round((cm / 2.54) * 4);
  return `${Math.floor(q / 4) || ""}${QUARTERS[q % 4]}` || "0";
};
export const cmDims = (p) => p.size.match(/[\d.]+/g).map(Number);
export const inches = (p) => cmDims(p).map(toIn).join(" × ") + " in";

export const STATUS = { available: "Available", reserved: "Reserved", sold: "Sold" };
export const priceLabel = (p) =>
  p.status === "sold" ? "Sold" : p.price ? "€" + p.price.toLocaleString("en") : "Price on request";

export const contact = {
  email: "nhu.hdao@gmail.com",
  instagram: "https://www.instagram.com/hyezhu",
  handle: "@hyezhu",
  city: "Bor, Serbia"
};

// What a collector needs to know before buying. Check every line against
// how you actually sell — these are commitments to buyers.
export const buying = [
  ["Original", "Every work is a one-of-a-kind original, painted and signed by the artist."],
  ["Certificate", "Each painting comes with a signed certificate of authenticity."],
  ["Framing", "Works are sold unframed on their stretcher bars, ready to hang."],
  ["Shipping", "Carefully packed in Bor, Serbia, and shipped worldwide. Delivery is quoted with your enquiry."],
  ["Commissions", "Open for a small number of commissions each year — tell me what you have in mind."]
];

// Artist CV. Add exhibitions as { year: "2025", title: "…", place: "…" };
// the section only shows once there is at least one.
export const cv = {
  facts: [
    ["Born", "Vietnam"],
    ["Lives and works", "Bor, Serbia — in Serbia for the past twelve years"],
    ["Medium", "Acrylic on canvas, with gold leaf and relief"]
  ],
  exhibitions: []
};

export const pad = (n) => (n < 10 ? "0" + n : "" + n);
