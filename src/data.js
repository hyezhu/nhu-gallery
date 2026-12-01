// The Seventeen Nights — one fable told across seventeen paintings.
// Order here is story order, not the order they were painted in.
// w/h are each file's real pixel size so frames never crop the work.

export const acts = [
  { id: "crown", numeral: "I", title: ["The", "Crown"], line: "It began with a gift she could not refuse." },
  { id: "mask", numeral: "II", title: ["The", "Mask"], line: "To be looked at for so long is to forget your own face." },
  { id: "deep", numeral: "III", title: ["The", "Deep"], line: "Some things can only be seen from underneath." },
  { id: "bloom", numeral: "IV", title: ["The", "Bloom"], line: "Nothing she carried up was the thing she went down for." }
];

// One piece of music per act — all public-domain recordings (see footer).
export const score = {
  crown: { src: "/audio/act-1-crown.mp3", piece: "Satie — Gnossienne No. 1" },
  mask: { src: "/audio/act-2-mask.mp3", piece: "Satie — Gnossienne No. 3" },
  deep: { src: "/audio/act-3-deep.mp3", piece: "Debussy — Clair de lune" },
  bloom: { src: "/audio/act-4-bloom.mp3", piece: "Satie — Gymnopédie No. 1" }
};

export const paintings = [
  {
    act: "crown", file: "painting-01.jpg", w: 1570, h: 1600, glow: "#c9a14a",
    title: "Gilded Crown", size: "25 × 25 cm", year: "2021",
    verse: "She was crowned before she was asked. The gold ran down her brow and into her eyes, until she could see nothing but its shine."
  },
  {
    act: "crown", file: "painting-05.jpg", w: 1000, h: 1600, glow: "#7b5fc0",
    title: "Gold over Violet", size: "30 × 40 cm", year: "",
    verse: "It did not stop at her. It kept falling — whole evenings of it, gold over violet — until the dusk itself was gilded shut."
  },
  {
    act: "crown", file: "painting-11.jpg", w: 984, h: 1600, glow: "#e0661f",
    title: "Falling Eyes", size: "40 × 60 cm", year: "2021",
    verse: "And everywhere, the watching. Eyes ripened on the ceiling like fruit, and dropped, one by one, into the blue."
  },
  {
    act: "mask", file: "painting-06.jpg", w: 1200, h: 1600, glow: "#3346d6",
    title: "The Hourglass", size: "25 × 30 cm", year: "2023",
    verse: "Behind her face a man was pouring himself away. She counted him grain by grain, and could not turn the glass."
  },
  {
    act: "mask", file: "painting-13.jpg", w: 1111, h: 1600, glow: "#d4582a",
    title: "Duality", size: "40 × 50 cm", year: "2020",
    verse: "So she split in two. One half she kept for daylight, one half for herself. Neither would look the other in the eye."
  },
  {
    act: "mask", file: "painting-15.jpg", w: 1080, h: 1500, glow: "#2bd9a8",
    title: "ADHD", size: "30 × 40 cm", year: "",
    verse: "Then everything spoke at once — flowers with eyes, a clown with an accordion, a regatta racing across her chest. No thought stood still long enough to hide behind."
  },
  {
    act: "mask", file: "painting-08.jpg", w: 1341, h: 1600, glow: "#d9772b",
    title: "Kitsune and Blossoms", size: "20 × 30 cm", year: "",
    verse: "Then a fox came, wearing a borrowed face, and told her: every mask is a door — if you wear it on the way out."
  },
  {
    act: "deep", file: "painting-07.jpg", w: 1281, h: 1600, glow: "#5a7fc5",
    title: "Undine", size: "50 × 50 cm", year: "2020",
    verse: "She went under. The water asked nothing of her, and for the first time her hair moved the way fire does."
  },
  {
    act: "deep", file: "painting-04.jpg", w: 1600, h: 1327, glow: "#8a4fc0",
    title: "Cosmic Octopus", size: "25 × 30 cm", year: "",
    verse: "At the bottom of the sea she found the sky. Something with eight arms was holding the stars in place, and burning."
  },
  {
    act: "deep", file: "painting-09.jpg", w: 1165, h: 1600, glow: "#6a6fd0",
    title: "Bloom in the Dark", size: "40 × 60 cm", year: "",
    verse: "A hand had been laid across her mouth, long ago. Down here, in the dark, flowers grew straight through it."
  },
  {
    act: "deep", file: "painting-10.jpg", w: 1113, h: 1600, glow: "#e08a1f",
    title: "Savanna of the Mind", size: "50 × 60 cm", year: "",
    verse: "Inside her skull there was one tree, and a whole evening going down behind it, and no one left to be afraid."
  },
  {
    act: "deep", file: "painting-16.jpg", w: 1117, h: 1500, glow: "#3a44c8",
    title: "Whale Shark", size: "50 × 60 cm", year: "2026",
    verse: "Then something vast rose beneath her, flecked with the same old gold — not a crown now, only light worn on the skin. She held on, and it carried her up."
  },
  {
    act: "bloom", file: "painting-02.jpg", w: 1151, h: 1600, glow: "#a9a9a9",
    title: "Lotus, in Grey and Gold", size: "50 × 60 cm", year: "",
    verse: "Morning came up grey. Out of the mud, lotus — and on each one, a little of the old gold, forgiven."
  },
  {
    act: "bloom", file: "painting-03.jpg", w: 1600, h: 1178, glow: "#e0b21f",
    title: "The Street Vendor", size: "40 × 50 cm", year: "",
    verse: "She remembered a yellow wall, two blue windows, a woman carrying the whole day on one shoulder. Home is a thing you carry."
  },
  {
    act: "bloom", file: "painting-17.jpg", w: 1350, h: 1650, glow: "#2fc1d0",
    title: "Birdman", size: "45 × 55 cm", year: "2026",
    verse: "On the road home she met another who had been crowned — a bird behind two gold blinders, flowers heavy on his head. He had chosen to keep them. A butterfly waited at his feet, patient as morning."
  },
  {
    act: "bloom", file: "painting-12.jpg", w: 1315, h: 1600, glow: "#2c74bc",
    title: "She Blooms", size: "40 × 50 cm", year: "",
    verse: "The crown came back as blossoms. They covered her eyes again — but this time she had closed them herself."
  },
  {
    act: "bloom", file: "painting-14.jpg", w: 1200, h: 1600, glow: "#8fb8d8",
    title: "Flower Crown", size: "25 × 30 cm", year: "",
    verse: "And then she looked up. Unmasked, ungilded, wearing only what had grown."
  }
].map((p, i) => ({ ...p, n: i + 1, src: "/images/" + p.file, medium: "Acrylic on canvas" }));

export const N = paintings.length;

export const ROMAN = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII", "XIII", "XIV", "XV", "XVI", "XVII"];

export const metaLine = (p) => [p.medium, p.size, p.year].filter(Boolean).join(" · ");

export const pad = (n) => (n < 10 ? "0" + n : "" + n);
