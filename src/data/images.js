// =================================================================
// 📸 CENTRALIZED IMAGE CONFIGURATION - MAHARANII EDITION
// =================================================================
// Replace `src` paths with your real photos placed inside
// `public/images/<category>/` anytime. Fallback illustrations are
// automatically shown if a real photo is not yet added!
// =================================================================

export const birthdayImages = [
  {
    id: 'queen-01',
    src: '/images/queen/queen-01.jpg',
    fallback: '/images/queen.svg',
    caption: 'Our Beautiful Queen 👑',
    hintPath: 'public/images/queen/queen-01.jpg'
  },
  {
    id: 'queen-02',
    src: '/images/queen/queen-02.jpg',
    fallback: '/images/cute_smile.svg',
    caption: 'My Pyaari Cutie Pieeeee ✨',
    hintPath: 'public/images/queen/queen-02.jpg'
  },
  {
    id: 'queen-03',
    src: '/images/queen/queen-03.jpg',
    fallback: '/images/bestie_moment.svg',
    caption: 'Birthday Princess & Malkin Ji 💖',
    hintPath: 'public/images/queen/queen-03.jpg'
  },
  {
    id: 'magazine-cover',
    src: '/images/magazine/cover-01.jpg',
    fallback: '/images/queen.svg',
    caption: 'Maharanii Vogue Cover 📰',
    hintPath: 'public/images/magazine/cover-01.jpg'
  },
  {
    id: 'gift-portrait',
    src: '/images/gifts/surprise-01.jpg',
    fallback: '/images/future_vibes.svg',
    caption: 'Special Surprise Portrait 🎁',
    hintPath: 'public/images/gifts/surprise-01.jpg'
  },
  {
    id: 'gift-meme',
    src: '/images/gifts/meme-01.jpg',
    fallback: '/images/game_night.svg',
    caption: 'Malkin Ji Supremacy 😂🙏',
    hintPath: 'public/images/gifts/meme-01.jpg'
  }
];

export const getImageById = (id) =>
  birthdayImages.find((img) => img.id === id) || birthdayImages[0];
