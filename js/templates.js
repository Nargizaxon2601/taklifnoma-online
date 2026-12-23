// Tadbir turlari, shablonlar, musiqalar va ochilish animatsiyalari.

export const TYPES = [
  { id: 'nikoh', name: "Nikoh to'yi", icon: '💍', pair: true, caption: "Nikoh to'yiga taklifnoma",
    lead: "Baxtimizning muhim kuni — nikoh to'yimizda siz aziz mehmonlarimizni birga bo'lishga taklif etamiz!",
    leadLong: "Sizni farzandlarimizning nikoh to'yi munosabati bilan o'tkaziladigan marosimga taklif etamiz.",
    text: "Hurmatli mehmon! Sizni farzandlarimizning nikoh to'yi munosabati bilan o'tkaziladigan bazmimizga lutfan taklif etamiz. Ushbu quvonchli kunimizni biz bilan birga baham ko'rishingizdan mamnun bo'lamiz." },
  { id: 'fotiha', name: "Fotiha to'y", icon: '💐', pair: true, caption: "Fotiha to'yiga taklifnoma",
    lead: "Hayotimizning quvonchli kuni — fotiha to'yimizda siz aziz mehmonlarimizni birga bo'lishga taklif etamiz!",
    leadLong: "Sizni farzandlarimizning fotiha to'yi munosabati bilan o'tkaziladigan marosimga taklif etamiz.",
    text: "Hurmatli mehmon! Sizni farzandlarimizning fotiha to'yiga lutfan taklif etamiz. Tashrifingiz bizga quvonch bag'ishlaydi." },
  { id: 'tugilgan', name: "Tug'ilgan kun", icon: '🎂', age: true, caption: "Tug'ilgan kunga taklifnoma",
    text: "Aziz do'stim! Sizni tug'ilgan kunim munosabati bilan o'tkaziladigan bayram kechasiga taklif qilaman. Kelishingizni intiqlik bilan kutaman!" },
  { id: 'sunnat', name: "Sunnat to'yi", icon: '🌙', caption: "Sunnat to'yiga taklifnoma",
    text: "Hurmatli mehmon! Sizni o'g'limiz {ism}ning sunnat to'yi munosabati bilan o'tkaziladigan to'y bazmiga lutfan taklif etamiz." },
  { id: 'beshik', name: "Beshik to'yi", icon: '👶', caption: "Beshik to'yiga taklifnoma",
    text: "Hurmatli mehmon! Sizni farzandimiz {ism}ning beshik to'yiga lutfan taklif etamiz. Quvonchimizga sherik bo'ling!" },
  { id: 'yubiley', name: 'Yubiley', icon: '🏆', age: true, caption: 'Yubileyga taklifnoma',
    text: "Hurmatli mehmon! Sizni {ism}ning {yosh} yoshlik yubileyi munosabati bilan o'tkaziladigan tantanali bazmga taklif etamiz." },
  { id: 'boshqa', name: 'Boshqa tadbir', icon: '✨', title: true, caption: 'Taklifnoma',
    text: "Hurmatli mehmon! Sizni tadbirimizga lutfan taklif etamiz. Tashrifingizdan mamnun bo'lamiz." },
];
export const typeById = (id) => TYPES.find((t) => t.id === id) || TYPES[0];

// deco: ornament turi; fx: uchib yuruvchi bezak; head/body: shriftlar
export const THEMES = [
  // ---- Premium (o'z sahnasi va animatsiyalari bor: js/premium.js, css/premium.css) ----
  { id: 'ipak', name: 'Zamonaviy Premium', premium: true, scene: 'ipak', for: ['nikoh', 'fotiha'],
    bg: '#17120e', paper: '#fbf5ea', ink: '#2e2620', accent: '#b8893b', soft: '#efe3cf',
    head: "'Great Vibes', cursive", body: "'Cormorant Garamond', serif", deco: 'flourish', fx: 'sparkle' },
  { id: 'samarqand', name: 'Milliy — Samarqand', premium: true, scene: 'koshin', for: ['nikoh', 'fotiha'],
    bg: '#fbf5ea', paper: '#fffaf1', ink: '#1d2f6b', accent: '#c9973e', soft: '#efe3cc',
    head: "'Great Vibes', cursive", body: "'Montserrat', sans-serif", deco: 'geo', fx: 'none' },
  { id: 'galaxy', name: 'Galaxy — Yulduzlar ostida', premium: true, scene: 'galaxy', for: ['nikoh', 'fotiha'],
    bg: '#0b0a2c', paper: '#1a1446', ink: '#f1ecff', accent: '#c7b3ff', soft: '#2c2366', dark: true,
    head: "'Great Vibes', cursive", body: "'Cormorant Garamond', serif", deco: 'stars', fx: 'sparkle' },
  { id: 'romantik', name: "Romantik — Gullar bog'i", premium: true, scene: 'romantik', for: ['nikoh', 'fotiha'],
    bg: '#1e0f0a', paper: '#2e1a12', ink: '#f8e9dc', accent: '#f2a7b6', soft: '#3a2018', dark: true,
    head: "'Great Vibes', cursive", body: "'Cormorant Garamond', serif", deco: 'floral', fx: 'petals' },
  { id: 'royal', name: 'Royal — Saroy uslubi', premium: true, scene: 'royal', for: ['nikoh', 'fotiha'],
    bg: '#22040a', paper: '#3e0a14', ink: '#fbe9cf', accent: '#e0b46a', soft: '#5a1020', dark: true,
    head: "'Great Vibes', cursive", body: "'Cormorant Garamond', serif", deco: 'flourish', fx: 'sparkle' },
  { id: 'minimal', name: 'Minimal — White Elegance', premium: true, scene: 'minimal', for: ['nikoh', 'fotiha'],
    bg: '#f7f4ee', paper: '#ffffff', ink: '#2b2622', accent: '#b8945a', soft: '#efe9df',
    head: "'Great Vibes', cursive", body: "'Cormorant Garamond', serif", deco: 'line', fx: 'none' },
  { id: 'kino', name: 'Cinematic — Kino uslubi', premium: true, scene: 'kino', for: ['nikoh', 'fotiha'],
    bg: '#0c0906', paper: '#1a140d', ink: '#f3e6cc', accent: '#e2b86a', soft: '#2a2116', dark: true,
    head: "'Great Vibes', cursive", body: "'Cormorant Garamond', serif", deco: 'line', fx: 'none' },
  { id: 'suzani', name: "O'zbekona — Suzani", premium: true, scene: 'suzani', for: ['nikoh', 'fotiha'],
    bg: '#f8efdf', paper: '#fffaf0', ink: '#3a1a1a', accent: '#b7262b', soft: '#f1e0c4',
    head: "'Great Vibes', cursive", body: "'Cormorant Garamond', serif", deco: 'geo', fx: 'none' },
  { id: 'oltin', name: 'Oltin klassika', for: ['nikoh', 'fotiha', 'yubiley', 'boshqa'],
    bg: '#fbf6ec', paper: '#fffdf7', ink: '#4a3b28', accent: '#b8893b', soft: '#e9dcc0',
    head: "'Great Vibes', cursive", body: "'Cormorant Garamond', serif", deco: 'flourish', fx: 'sparkle' },
  { id: 'gul', name: 'Gulli bahor', for: ['nikoh', 'fotiha', 'tugilgan', 'beshik'],
    bg: '#fdf0f1', paper: '#fffafa', ink: '#6b3b45', accent: '#d47a8c', soft: '#f6d3da',
    head: "'Great Vibes', cursive", body: "'Cormorant Garamond', serif", deco: 'floral', fx: 'petals' },
  { id: 'naqsh', name: 'Milliy naqsh', for: ['nikoh', 'fotiha', 'sunnat', 'beshik', 'yubiley', 'boshqa'],
    bg: '#0f2f5c', paper: '#13386b', ink: '#f6ecd6', accent: '#e2b85c', soft: '#2a5592', dark: true,
    head: "'Marck Script', cursive", body: "'Cormorant Garamond', serif", deco: 'geo', fx: 'sparkle' },
  { id: 'zumrad', name: 'Tungi zumrad', for: ['nikoh', 'fotiha', 'yubiley', 'boshqa'],
    bg: '#0d3b33', paper: '#114a40', ink: '#f3ead2', accent: '#d8b15e', soft: '#1f6b5d', dark: true,
    head: "'Great Vibes', cursive", body: "'Playfair Display', serif", deco: 'flourish', fx: 'sparkle' },
  { id: 'bordo', name: 'Bordo shohona', for: ['nikoh', 'fotiha', 'yubiley'],
    bg: '#4a0f1c', paper: '#5c1526', ink: '#f8e9d6', accent: '#e0b46a', soft: '#7a2337', dark: true,
    head: "'Great Vibes', cursive", body: "'Playfair Display', serif", deco: 'geo', fx: 'petals' },
  { id: 'oq', name: 'Oq minimal', for: ['nikoh', 'fotiha', 'tugilgan', 'sunnat', 'beshik', 'yubiley', 'boshqa'],
    bg: '#f4f4f2', paper: '#ffffff', ink: '#222222', accent: '#222222', soft: '#e4e4e0',
    head: "'Playfair Display', serif", body: "'Montserrat', sans-serif", deco: 'line', fx: 'none' },
  { id: 'lavanda', name: 'Lavanda', for: ['nikoh', 'fotiha', 'tugilgan', 'beshik', 'boshqa'],
    bg: '#f1ecf8', paper: '#fcfaff', ink: '#45395e', accent: '#8d6cc0', soft: '#ddd0f0',
    head: "'Great Vibes', cursive", body: "'Cormorant Garamond', serif", deco: 'floral', fx: 'petals' },
  { id: 'shar', name: 'Shar va konfetti', for: ['tugilgan', 'yubiley', 'boshqa'],
    bg: '#fff4d6', paper: '#fffdf5', ink: '#3b2f63', accent: '#ff5a7a', soft: '#ffe1a1',
    head: "'Lobster', cursive", body: "'Montserrat', sans-serif", deco: 'balloons', fx: 'confetti' },
  { id: 'bolalar', name: 'Bolalar bayrami', for: ['tugilgan', 'beshik', 'sunnat'],
    bg: '#e8f6ff', paper: '#ffffff', ink: '#2f4a6b', accent: '#ff9f43', soft: '#cdeaff',
    head: "'Fredoka', sans-serif", body: "'Fredoka', sans-serif", deco: 'stars', fx: 'confetti' },
  { id: 'osmon', name: 'Moviy osmon', for: ['sunnat', 'beshik', 'tugilgan', 'boshqa'],
    bg: '#e9f2fb', paper: '#f9fcff', ink: '#1f3d63', accent: '#3d7cc9', soft: '#cfe1f5',
    head: "'Marck Script', cursive", body: "'Montserrat', sans-serif", deco: 'stars', fx: 'sparkle' },
  { id: 'tilla', name: 'Qora va tilla', for: ['yubiley', 'tugilgan', 'boshqa', 'nikoh'],
    bg: '#111111', paper: '#1a1a1a', ink: '#f1e6cc', accent: '#d4af37', soft: '#333333', dark: true,
    head: "'Playfair Display', serif", body: "'Montserrat', sans-serif", deco: 'line', fx: 'sparkle' },
  { id: 'shaftoli', name: 'Shaftoli gullari', for: ['nikoh', 'fotiha', 'beshik', 'tugilgan'],
    bg: '#fff1e8', paper: '#fffaf6', ink: '#6a4234', accent: '#e58b62', soft: '#fbd9c6',
    head: "'Marck Script', cursive", body: "'Cormorant Garamond', serif", deco: 'floral', fx: 'petals' },
];
export const themeById = (id) => THEMES.find((t) => t.id === id) || THEMES.find((t) => t.id === 'oltin');

export const OPENINGS = [
  { id: 'konvert', name: 'Konvert ochiladi' },
  { id: 'parda', name: 'Parda ochiladi' },
  { id: 'muhr', name: 'Muhr va yorug\'lik' },
];

export const MUSIC = [
  { id: 'kanon', name: 'Kanon (Pachelbel)' },
  { id: 'romantik', name: 'Romantik arpejjo' },
  { id: 'elise', name: 'Elizaga (Betxoven)' },
  { id: 'quvonch', name: "Quvonch qo'shig'i (Betxoven)" },
  { id: 'tugilgan', name: "Tug'ilgan kuning bilan" },
  { id: 'alla', name: 'Alla (Brams)' },
  { id: 'none', name: "Musiqasiz" },
];

export const MONTHS = ['yanvar', 'fevral', 'mart', 'aprel', 'may', 'iyun', 'iyul', 'avgust', 'sentabr', 'oktabr', 'noyabr', 'dekabr'];
export const WEEKDAYS = ['Yakshanba', 'Dushanba', 'Seshanba', 'Chorshanba', 'Payshanba', 'Juma', 'Shanba'];

// Shablonni tanlashda ko'rsatiladigan namunaviy ma'lumot
export function sample(type) {
  const t = typeById(type);
  const d = new Date(Date.now() + 40 * 864e5); d.setHours(18, 0, 0, 0);
  const iso = new Date(d.getTime() - d.getTimezoneOffset() * 6e4).toISOString().slice(0, 16);
  return {
    type: t.id, theme: 'oltin', opening: 'konvert', music: 'kanon',
    a: t.pair ? 'Aziz' : (t.id === 'beshik' ? 'Muhammadali' : t.id === 'sunnat' ? 'Abdulloh' : 'Malika'),
    b: t.pair ? 'Malika' : '', age: t.age ? (t.id === 'yubiley' ? '60' : '25') : '', title: t.title ? 'Bayram kechasi' : '',
    date: iso, venue: '"Navro\'z" to\'yxonasi', address: "Toshkent sh., Amir Temur ko'chasi, 1",
    map: '', phone: '', hosts: 'Hurmat bilan, Karimovlar oilasi', text: t.text,
    photos: [], countdown: true, rsvp: true,
  };
}
