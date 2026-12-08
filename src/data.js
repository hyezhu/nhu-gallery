// Nhu — Paintings. Each work stands on its own with a short curatorial
// note. Works are shown in three groups, in this order:
//   inner — surrealist work, the direction Nhu is pursuing
//   life  — earlier work painted from observation
//   sold  — works now in private collections
// Within each group, newest first. w/h are each file's real pixel size
// (cropped to the bare canvas, no frames) so the site never crops the work.

export const site = {
  title: ["Emotions,", "told in color"],
  lede: "Surrealist paintings of an inner world — thoughts and feelings that were never said out loud, given colour on canvas. By Nhu, a Vietnamese artist working in Bor, Serbia.",
  gate: ["Welcome to", "the studio"],
  heroImage: "/images/painting-12.jpg",
  heroAlt: "She Blooms — a face hidden behind a crown of coral blossoms"
};

export const groups = [
  {
    id: "inner", label: "The inner world", title: ["Unspoken,", "made visible"],
    line: "Surrealist work — each canvas a thought or feeling that had no words yet."
  },
  {
    id: "life", label: "From life", title: ["Where it", "began"],
    line: "Works painted from observation — the places, creatures and faces the inner work grew out of."
  },
  {
    id: "sold", label: "Sold works", title: ["Now in", "private collections"],
    line: ""
  }
];

// Artist statement, in Nhu's voice
export const bio = [
  "I'm Nhu, a painter from Vietnam. I've lived in Serbia for the past twelve years and today I work in Bor.",
  "Painting is how I say what I don't say out loud. Each canvas begins as a thought or a feeling that has no words yet, and colour becomes the language I give it. I don't paint what I see — I paint what it feels like inside. Canvas and colour are how I make my inner world visible.",
  "My work is surrealist: I take things you recognise — a face, an eye, a flower — and let them do what they can't in real life. Sometimes that means surreal faces, sometimes poured colour or collage. What stays constant is what I keep returning to — eyes that are covered or multiplied, flowers that grow where they shouldn't, faces that split or hide behind masks, and gold, never as decoration but as something carried."
];

// Background music: slow, quiet piano, played in turn. All public-domain
// or CC0 recordings (credited in the footer).
export const playlist = [
  { src: "/audio/1-gymnopedie-1.mp3", piece: "Satie — Gymnopédie No. 1" },
  { src: "/audio/2-clair-de-lune.mp3", piece: "Debussy — Clair de lune" },
  { src: "/audio/3-fille-aux-cheveux-de-lin.mp3", piece: "Debussy — La fille aux cheveux de lin" },
  { src: "/audio/4-traumerei.mp3", piece: "Schumann — Träumerei" },
  { src: "/audio/5-nocturne-op9-2.mp3", piece: "Chopin — Nocturne in E-flat, Op. 9 No. 2" }
];

export const paintings = [
  // ---- The inner world
  {
    group: "inner", file: "painting-17.jpg", w: 1350, h: 1650, glow: "#2fc1d0",
    title: "Birdman", size: "45 × 55 cm", year: "2026",
    voice: "/voice/birdman.m4a", voiceLength: "0:25",
    note: "A bird figure hides behind two raised gold blinders, a crown of bright flowers on its head and a monocle chain looping down; a small butterfly waits on a gold stem. It reads as the portrait of a feeling rather than a creature — the wish to appear adorned and composed while shielding what's underneath. Sculptural gold and saturated colour: the most assured of the recent work."
  },
  {
    group: "inner", file: "painting-15.jpg", w: 1080, h: 1500, glow: "#2bd9a8", medium: "Acrylic and collage on canvas",
    title: "ADHD", size: "30 × 40 cm", year: "2026",
    voice: "/voice/adhd.m4a", voiceLength: "0:26",
    note: "Painted flowers with eyes and smiling faces, magazine cut-outs — a mime with an accordion, a regatta, a reclining figure — and streaks of turquoise dragged across all of it. This is a racing mind seen from the inside: every thought arriving at once, none of them willing to wait."
  },
  {
    group: "inner", file: "painting-01.jpg", w: 1290, h: 1290, glow: "#c9a14a",
    title: "The Queen", size: "25 × 25 cm", year: "2021",
    voice: "/voice/the-queen.m4a", voiceLength: "0:23",
    note: "Crowned in textured gold, she lets the gold run down over her blank white eyes. A queen who can no longer see her own kingdom — a thought that is hard to say aloud: the very thing we are crowned for can blind us. An early statement of two motifs that keep returning, gold and eyes that cannot see."
  },
  {
    group: "inner", file: "painting-05.jpg", w: 886, h: 1496, glow: "#7b5fc0",
    title: "Bleeding Gold", size: "30 × 40 cm", year: "2021",
    note: "No figure at all — gold and violet poured down the canvas in long drips that pool into black, like a wound that bleeds gold. A feeling before it has a shape: something precious leaving slowly, and shining as it goes."
  },
  {
    group: "inner", file: "painting-11.jpg", w: 956, h: 1576, glow: "#e0661f",
    title: "They're Watching", size: "40 × 60 cm", year: "2021",
    note: "Eyes hang on long yellow stems from an orange sky and droop into deep blue like ripening fruit, every one of them turned outward. The quiet, constant weight of being watched — by others, or by oneself — given a body."
  },
  {
    group: "inner", file: "painting-09.jpg", w: 1144, h: 1582, glow: "#6a6fd0",
    title: "Unspoken", size: "40 × 60 cm", year: "2021",
    voice: "/voice/unspoken.m4a", voiceLength: "0:32",
    note: "A pale blue head beneath a spiral galaxy. A dark handprint presses over the mouth, holding the words in, while white flowers grow up through the face and over the hand. What was never said finds another way out."
  },
  {
    group: "inner", file: "painting-12.jpg", w: 1292, h: 1568, glow: "#2c74bc",
    title: "She Blooms", size: "40 × 50 cm", year: "2020",
    voice: "/voice/she-blooms.m4a", voiceLength: "0:26",
    note: "A face vanishes into a crown of coral blossoms and bare branches; only the lips remain. Not hiding so much as turning inward — the eyes closed to the outside so that something inside can grow."
  },
  {
    group: "inner", file: "painting-13.jpg", w: 1111, h: 1600, glow: "#d4582a",
    title: "The Other Side", size: "40 × 50 cm", year: "2020",
    voice: "/voice/the-other-side.m4a", voiceLength: "0:28",
    note: "One face, two selves: warm and open on one side, pale, sharp-eared and guarded on the other, with spheres drifting across a sunset ground. Everyone meets the first side; this painting shows the other — the one who stays quiet."
  },
  // ---- From life
  {
    group: "life", file: "painting-16.jpg", w: 1117, h: 1500, glow: "#3a44c8",
    title: "Whale Shark", size: "50 × 60 cm", year: "2026",
    note: "A whale shark rises through deep ultramarine water, its body shading from rust to turquoise and flecked with gold. A creature from life, painted as a mood — vast, calm and unhurried, the feeling of being carried upward."
  },
  {
    group: "life", file: "painting-14.jpg", w: 1200, h: 1600, glow: "#8fb8d8",
    title: "Flower Crown", size: "25 × 30 cm", year: "2019",
    note: "A young woman in a wreath of pale flowers looks up and slightly away. Softer and more painterly, built from washes of blue and cream and a loose, drawn line — an open, hopeful face."
  },
  {
    group: "life", file: "painting-02.jpg", w: 1134, h: 1590, glow: "#a9a9a9",
    title: "Lotus, in Grey and Gold", size: "50 × 60 cm", year: "2019",
    note: "Lotus flowers and seed pods painted almost entirely in greys, with small touches of gold at their hearts. An early study in restraint — calm, before the colour arrived."
  },
  {
    group: "life", file: "painting-03.jpg", w: 1426, h: 1012, glow: "#e0b21f",
    title: "The Street Vendor", size: "40 × 50 cm", year: "2019",
    note: "A street vendor in a conical hat crosses a sun-yellow wall, two baskets balanced on a shoulder pole. One of the earliest works here, observed with care — a memory of Vietnam, and the point the work set out from."
  },
  // ---- Sold
  {
    group: "sold", status: "sold", file: "painting-04.jpg", w: 1574, h: 1316, glow: "#8a4fc0",
    title: "Cosmic Octopus", size: "25 × 30 cm", year: "2025",
    note: "An octopus floats in a starry sky, ringed by flames of orange and gold, its tentacles reaching every edge. Restless energy with nowhere to go but everywhere — a playful picture of a crowded, burning mind."
  },
  {
    group: "sold", status: "sold", file: "painting-08.jpg", w: 1341, h: 1600, glow: "#d9772b",
    title: "Kitsune and Blossoms", size: "20 × 30 cm", year: "2024",
    note: "A kitsune — the shape-shifting fox of Japanese folklore — as a mask, torn open to show a grey mask beneath, with cherry blossoms below. The faces we wear over other faces, and how many layers lie before the real one."
  },
  {
    group: "sold", status: "sold", file: "painting-06.jpg", w: 1200, h: 1600, glow: "#3346d6",
    title: "The Hourglass", size: "25 × 30 cm", year: "2023",
    note: "A mask-like face with an hourglass at its centre: a figure above pours dark sand onto a lone man below, while lashed eyes look out like clock faces. Time and worry running through the self."
  },
  {
    group: "sold", status: "sold", file: "painting-10.jpg", w: 960, h: 1464, glow: "#e08a1f",
    title: "Savanna of the Mind", size: "50 × 60 cm", year: "2023",
    note: "A thought bubble set against a purple galaxy, holding a savanna sunset and a single acacia tree. A daydream of warmth and distance — somewhere the mind goes to rest."
  },
  {
    group: "sold", status: "sold", file: "painting-07.jpg", w: 1281, h: 1498, glow: "#5a7fc5",
    title: "In Her Hands", size: "50 × 50 cm", year: "2020",
    note: "A water spirit, blue-skinned, flame-red hair streaming across a ground of black ribbons and yellow flowers. She holds a single dark bloom to her chest — whatever she carries, she carries close. An early, stylised work: longing given a figure."
  }
].map((p, i) => ({
  // Defaults — set price (a number, in euros) or status ("available" |
  // "reserved" | "sold") on any painting above to override.
  price: null, status: "available", medium: "Acrylic on canvas",
  ...p, n: i + 1, src: "/images/" + p.file
}));

export const N = paintings.length;
export const available = paintings.filter((p) => p.status !== "sold");
export const sold = paintings.filter((p) => p.status === "sold");
export const inGroup = (id) => paintings.filter((p) => p.group === id);


const WORDS = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve",
  "thirteen", "fourteen", "fifteen", "sixteen", "seventeen", "eighteen", "nineteen", "twenty"];
const word = (n) => WORDS[n] || String(n);
export const countWord = word(N);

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
    ["Style", "Symbolic surrealism"],
    ["Medium", "Acrylic on canvas, with gold leaf, relief and collage"]
  ],
  exhibitions: []
};

export const pad = (n) => (n < 10 ? "0" + n : "" + n);
