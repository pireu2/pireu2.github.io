export interface MotoPhoto {
  src: string;
  alt: string;
  objectPosition: string;
}

export interface GymPhoto {
  src: string;
  alt: string;
}

export interface FavoriteGame {
  id: string;
  title: string;
  genre: string;
  note: string;
  cover: string;
  steamUrl: string;
}

export const MOTO_DATA = {
  title: 'Motorcycling',
  bike: 'CFMoto 450SR',
  summary:
    'Most free weekends go to the bike. Track days whenever I can get out on circuit, and mountain roads when I just want to ride.',
  videoId: '0tAdYU7S_us',
  videoUrl: 'https://youtu.be/0tAdYU7S_us',
  videoLabel: 'YouTube',
  videoThumb: '/art/personal/moto-video-thumb.webp',
  photos: [
    {
      src: '/art/personal/moto-track-right.webp',
      alt: 'Sebastian Duică riding a white and orange CFMoto 450SR on track',
      objectPosition: '50% 54%',
    },
    {
      src: '/art/personal/moto-track-lean.webp',
      alt: 'Sebastian Duică leaning into a left-hand apex on a CFMoto 450SR',
      objectPosition: '48% 52%',
    },
    {
      src: '/art/personal/moto-mountain-sunset.webp',
      alt: 'Sebastian Duică parked on a mountain pass overlooking a lake at sunset with his CFMoto 450SR',
      objectPosition: '50% 66%',
    },
  ] satisfies MotoPhoto[],
} as const;

export const BODYBUILDING_DATA = {
  title: 'Bodybuilding',
  summary:
    'Been lifting for a few years now. Nothing complicated: show up, train hard, track the numbers, and build consistency and discipline.',
  photos: [
    {
      src: '/art/personal/gym-front.webp',
      alt: 'Sebastian Duică in a gym three-quarter physique portrait',
    },
    {
      src: '/art/personal/gym-back.webp',
      alt: 'Sebastian Duică hitting a back double-bicep pose in the gym',
    },
  ] satisfies GymPhoto[],
} as const;

export const GAMING_DATA = {
  title: 'Gaming',
  steamUrl: 'https://steamcommunity.com/id/pireu/',
  steamLabel: 'Steam Profile (@pireu)',
  intro:
    'Mostly RPGs and grand strategy. And most of the inspiration for the look and feel of this page came from here.',
  games: [
    {
      id: 'bg3',
      title: "Baldur's Gate 3",
      genre: 'Larian Studios',
      note: "Easily one of the best RPGs I've played. The storytelling, dialogue, and companion arcs are on another level, and the choices you make actually shape how every character's story plays out.",
      cover: '/art/personal/game-bg3.webp',
      steamUrl: 'https://store.steampowered.com/app/1086940/Baldurs_Gate_3/',
    },
    {
      id: 'witcher3',
      title: 'The Witcher 3: Wild Hunt',
      genre: 'CD PROJEKT RED',
      note: 'My all-time favorite game. I loved the world and writing so much I ended up reading the books too, and nothing else quite matches its atmosphere, music, and side quests.',
      cover: '/art/personal/game-witcher3.webp',
      steamUrl: 'https://store.steampowered.com/app/292030/The_Witcher_3_Wild_Hunt/',
    },
    {
      id: 'kcd',
      title: 'Kingdom Come: Deliverance',
      genre: 'Warhorse Studios',
      note: 'Grounded 15th-century Bohemia with no fantasy shortcuts. The realism, historical detail, and slow immersion pull you right into the world, and it shaped a lot of the visual direction here.',
      cover: '/art/personal/game-kcd.webp',
      steamUrl: 'https://store.steampowered.com/app/379430/Kingdom_Come_Deliverance/',
    },
    {
      id: 'eu4',
      title: 'Europa Universalis IV',
      genre: 'Paradox Interactive',
      note: 'My most played game by far, with way too many hours sunk into maps, diplomacy, and trade routes. There is always one more campaign to start.',
      cover: '/art/personal/game-eu4.webp',
      steamUrl: 'https://store.steampowered.com/app/236850/Europa_Universalis_IV/',
    },
  ] satisfies FavoriteGame[],
} as const;
