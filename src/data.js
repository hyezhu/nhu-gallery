// Nhu — Paintings. Each work stands on its own with a short curatorial
// note; there is no narrative running through them. Order is the order
// they are shown in: recent work first, sold works last.
// w/h are each file's real pixel size (cropped to the bare canvas, no
// frames) so the site never crops the work.

export const site = {
  title: ["Emotions,", "told in color"],
  lede: "Original paintings by Nhu — a Vietnamese artist working in Bor, Serbia. Acrylic on canvas, often with gold.",
  gate: ["Welcome to", "the studio"],
  heroImage: "/images/painting-17.jpg",
  heroAlt: "Birdman — a bird figure in gold blinders and a crown of flowers"
};

// Background music, played in turn — all freely licensed recordings (see footer).
export const playlist = [
  { src: "/audio/act-1-home.mp3", piece: "Debussy — Reflets dans l'eau" },
  { src: "/audio/act-3-dark.mp3", piece: "Debussy — La Cathédrale engloutie" },
  { src: "/audio/act-4-bloom.mp3", piece: "Debussy — Clair de lune" },
  { src: "/audio/act-2-noise.mp3", piece: "Chopin — Prelude in D minor, Op. 28 No. 24" }
];

export const paintings = [
  {
    file: "painting-17.jpg", w: 1350, h: 1650, glow: "#2fc1d0",
    title: "Birdman", size: "45 × 55 cm", year: "2026",
    note: "A black-beaked bird in a collar of deep blue feathers, two gold blinders raised in relief over its eyes and a monocle chain looping down. A crown of bright flowers sits on its head against fields of red and turquoise; a small butterfly rests on a gold stem nearby. Sculptural gold, saturated colour and a theatrical sense of costume."
  },
  {
    file: "painting-16.jpg", w: 1117, h: 1500, glow: "#3a44c8",
    title: "Whale Shark", size: "50 × 60 cm", year: "2026",
    note: "A whale shark rises through deep ultramarine water, its body shading from rust to turquoise and flecked with gold that catches the light the way sun catches the real animal's spots. One form, one field of colour, nothing extra — among the most assured works here."
  },
  {
    file: "painting-01.jpg", w: 1290, h: 1290, glow: "#c9a14a",
    title: "Gilded Crown", size: "25 × 25 cm", year: "2021",
    note: "A face crowned in textured gold, the gold running down the brow like melting wax and over blank white eyes. The flat sky-blue ground and firm outline give it the clarity of an icon, while the drips turn the crown into a weight. An early statement of two motifs that return again and again: gold, and eyes that cannot see."
  },
  {
    file: "painting-12.jpg", w: 1292, h: 1568, glow: "#2c74bc",
    title: "She Blooms", size: "40 × 50 cm", year: "",
    note: "A face disappears into a crown of coral blossoms and bare black branches; only the nose and red lips remain. Against the deep blue gradient the flowers seem to glow. A gentle counterpart to Gilded Crown — the eyes are covered again, but by something living."
  },
  {
    file: "painting-14.jpg", w: 1200, h: 1600, glow: "#8fb8d8",
    title: "Flower Crown", size: "25 × 30 cm", year: "",
    note: "A young woman in a wreath of pale flowers looks up and slightly away. Softer and more painterly than the graphic works, built from washes of blue and cream and a loose, drawn line — the most open face in the collection."
  },
  {
    file: "painting-13.jpg", w: 1111, h: 1600, glow: "#d4582a",
    title: "Duality", size: "40 × 50 cm", year: "2020",
    note: "A face divided down the middle: one side warm, blue-haired and open, the other pale, dark-haired and guarded, with a pointed ear. Spheres drift across a sunset ground of yellow, orange and red. A portrait of two selves sharing one face."
  },
  {
    file: "painting-11.jpg", w: 956, h: 1576, glow: "#e0661f",
    title: "Falling Eyes", size: "40 × 60 cm", year: "2021",
    note: "Eyes hang on long yellow stems from an orange sky and droop down into deep blue like ripening fruit. Surreal and a little unsettling, the painting turns the feeling of being watched into something organic and heavy, in bold flat colour and a strong graphic line."
  },
  {
    file: "painting-09.jpg", w: 1144, h: 1582, glow: "#6a6fd0",
    title: "Bloom in the Dark", size: "40 × 60 cm", year: "",
    note: "A pale blue head against a night sky, a spiral galaxy above it like a thought. A dark handprint covers the mouth, and a vine of white flowers grows up through the face and over the hand. Silence and growth in one image — and the flowers have the last word."
  },
  {
    file: "painting-15.jpg", w: 1080, h: 1500, glow: "#2bd9a8", medium: "Acrylic and collage on canvas",
    title: "ADHD", size: "30 × 40 cm", year: "",
    note: "The most crowded canvas in the collection: painted flowers with eyes and smiling faces, magazine cut-outs — a mime with an accordion, a regatta, a reclining figure — and streaks of turquoise dragged over everything. Nothing sits still. It is less a picture of distraction than a direct experience of it."
  },
  {
    file: "painting-05.jpg", w: 886, h: 1496, glow: "#7b5fc0",
    title: "Gold over Violet", size: "30 × 40 cm", year: "",
    note: "Pure abstraction: gold and violet poured and pulled down the canvas in long drips that pool into black at the bottom. The paint keeps its own texture and shine, so the work shifts with the light in the room. The gold that appears elsewhere as crowns and leaf is here freed from any figure."
  },
  {
    file: "painting-02.jpg", w: 1134, h: 1590, glow: "#a9a9a9",
    title: "Lotus, in Grey and Gold", size: "50 × 60 cm", year: "",
    note: "Lotus flowers and seed pods rise from dark leaves, painted almost entirely in greys. Small touches of gold at the hearts of the flowers are the only warmth. The most meditative work here — a flower that grows clean out of mud, rendered without colour but not without light."
  },
  {
    file: "painting-03.jpg", w: 1426, h: 1012, glow: "#e0b21f",
    title: "The Street Vendor", size: "40 × 50 cm", year: "",
    note: "A street vendor in a conical hat crosses a sun-yellow wall, two baskets balanced on a shoulder pole. Painted with near-documentary calm, the scene is held together by its two blues — window and door — and the long diagonals of the overhead wires. The most quietly observed work in the collection, and a direct line back to Vietnam."
  },
  // Sold works
  {
    status: "sold", file: "painting-04.jpg", w: 1574, h: 1316, glow: "#8a4fc0",
    title: "Cosmic Octopus", size: "25 × 30 cm", year: "",
    note: "An octopus floats against a starry blue-black sky, ringed by flames of orange and gold, its curling tentacles reaching to every edge of the canvas. Sea creature and cosmos at once — a playful, high-energy work."
  },
  {
    status: "sold", file: "painting-06.jpg", w: 1200, h: 1600, glow: "#3346d6",
    title: "The Hourglass", size: "25 × 30 cm", year: "2023",
    note: "A mask-like face split into bands of lavender, ochre and cobalt. At its centre is an hourglass: a seated figure above pours dark sand onto a lone man below, while lashed eyes on either side look out like clock faces. A dense, symbolic painting about time running through the self."
  },
  {
    status: "sold", file: "painting-07.jpg", w: 1281, h: 1498, glow: "#5a7fc5",
    title: "Undine", size: "50 × 50 cm", year: "2020",
    note: "The water spirit of folklore: blue-skinned, flame-red hair streaming sideways across a cream ground of black ribbons and small yellow flowers, a dark bloom held to her chest. Elongated, stylised and decorative, with a strong sense of line."
  },
  {
    status: "sold", file: "painting-08.jpg", w: 1341, h: 1600, glow: "#d9772b",
    title: "Kitsune and Blossoms", size: "20 × 30 cm", year: "",
    note: "A kitsune — the shape-shifting fox of Japanese folklore — as a mask, torn open to show a grey mask beneath, with cherry blossoms along the bottom edge. Warm orange against charcoal greys: a painting about the faces worn over other faces."
  },
  {
    status: "sold", file: "painting-10.jpg", w: 960, h: 1464, glow: "#e08a1f",
    title: "Savanna of the Mind", size: "50 × 60 cm", year: "",
    note: "A thought bubble set against a deep purple galaxy, holding a savanna sunset and a single acacia tree. Hot orange sky over a black horizon inside, cool cosmic space outside — a small daydream of warmth and distance."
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
    ["Medium", "Acrylic on canvas, with gold leaf and relief"]
  ],
  exhibitions: []
};

export const pad = (n) => (n < 10 ? "0" + n : "" + n);
