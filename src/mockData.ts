import type { Product } from './types';

export const mockProducts: Product[] = [
  {
    id: 'crimson-royale',
    name: 'Crimson Royale',
    description: 'A deep, dramatic burgundy base layered with hand-placed flakes of 24k gold leaf. Perfectly balanced between vintage royalty and modern edge. Ideal for festive seasons and evening wear.',
    style: 'Deep burgundy with delicate 24k gold foil highlights',
    category: 'bold-glam',
    price: 1299,
    image: 'crimson_royale', // Identifier for custom rendering / placeholder
    altText: 'A premium fanned set of almond-shaped press-on nails in deep burgundy-red with subtle, shimmering gold leaf flakes scattered along the tips.',
    sizes: ['S', 'M', 'L'],
    finishes: ['glossy', 'matte'],
    bestseller: true,
    stockLimit: 3, // Real urgency trigger
  },
  {
    id: 'blush-whisper',
    name: 'Blush Whisper',
    description: 'The ultimate "your nails but better" set. A sheer, milky blush nude with a velvet-matte or high-gloss finish. Designed for clean-girl everyday aesthetics.',
    style: 'Sheer milky blush nude, soft and minimalistic',
    category: 'everyday-soft',
    price: 999,
    image: 'blush_whisper',
    altText: 'Elegant coffin-shaped press-on nails featuring a clean, semi-translucent milky blush pink coat under a flawless high-gloss glaze.',
    sizes: ['S', 'M', 'L'],
    finishes: ['glossy', 'matte'],
    isNew: true,
  },
  {
    id: 'gilded-petals',
    name: 'Gilded Petals',
    description: 'Soft rose-pink petals hand-painted over a neutral base, topped with delicate gold vines. Each nail is unique and takes over 45 minutes to hand-paint.',
    style: 'Hand-painted blush rose with fine gold vine detailing',
    category: 'bold-glam',
    price: 1399,
    image: 'gilded_petals',
    altText: 'Almond press-on nails with delicate hand-drawn rose petals and fine, metallic gold leaf patterns over a neutral cream base.',
    sizes: ['S', 'M', 'L'],
    finishes: ['glossy'],
    bestseller: true,
  },
  {
    id: 'barely-blush',
    name: 'Barely Blush',
    description: 'A classic, full-coverage neutral nude pink. Simple, elegant, and versatile enough for corporate wear, brunch, or casual outings. Reusable and durable.',
    style: 'Full coverage classic neutral nude-pink',
    category: 'everyday-soft',
    price: 899,
    image: 'barely_blush',
    altText: 'Short round press-on nails coated in a warm, opaque neutral pink-nude finish.',
    sizes: ['S', 'M', 'L'],
    finishes: ['glossy', 'matte'],
  },
  {
    id: 'midnight-velvet',
    name: 'Midnight Velvet',
    description: 'A rich burgundy-black base with a textured matte finish and a gold glitter cuff at the cuticle. High contrast, moody, and ultra-glamorous.',
    style: 'Matte burgundy-black with micro-gold glitter cuffs',
    category: 'bold-glam',
    price: 1499,
    image: 'midnight_velvet',
    altText: 'Coffin-shaped press-on nails finished in a velvet-matte dark burgundy near black with a sharp, sparkling gold glitter line hugging the cuticle bed.',
    sizes: ['S', 'M', 'L'],
    finishes: ['matte'],
    stockLimit: 2,
  },
  {
    id: 'glazed-shell',
    name: 'Glazed Shell',
    description: 'An ethereal pink chrome set that catches the light with iridescent white and soft violet reflects. Inspired by glazed donut trends.',
    style: 'Iridescent pearl chrome over a translucent pink base',
    category: 'everyday-soft',
    price: 1099,
    image: 'glazed_shell',
    altText: 'Glossy almond press-on nails with a radiant pearlescent chrome shimmer reflecting pink and purple hues under sunlight.',
    sizes: ['S', 'M', 'L'],
    finishes: ['glossy'],
    isNew: true,
  }
];

export interface InstagramPost {
  id: string;
  imageType: string;
  caption: string;
  likes: number;
}

export const mockInstagramPosts: InstagramPost[] = [
  {
    id: 'ig-1',
    imageType: 'unboxing',
    caption: 'Unboxing our bestseller "Crimson Royale" ✨ Flat-laid in our signature clear case. Ready to wear in under 5 minutes! #prettypressed #pressonnails #handmadeindia',
    likes: 84
  },
  {
    id: 'ig-2',
    imageType: 'client-hand',
    caption: 'Mondays are better with the perfect blush nude. "Blush Whisper" styled in Medium Coffin ☕️ Tap link in bio to shop. #neutralnails #cleangirlaesthetic',
    likes: 112
  },
  {
    id: 'ig-3',
    imageType: 'custom-process',
    caption: 'Handcrafting your custom orders today! Here is a sneak peek at a hand-painted gold foil request. Send us a DM to bring your dream nails to life 💅 #handcraftedwithlove',
    likes: 95
  },
  {
    id: 'ig-4',
    imageType: 'kit-prep',
    caption: 'Every order comes packed with our complete Application Kit: professional nail glue, prep alcohol pads, a mini wood buffer, and cuticle stick. Reusable wear starts with prep! 📦',
    likes: 73
  },
  {
    id: 'ig-5',
    imageType: 'gilded-close',
    caption: 'Up close with "Gilded Petals". Yes, every single vine is hand-painted under a magnifier. No stickers, no shortcuts. Just pure art. 🌸✨ #handmadeinindia',
    likes: 120
  },
  {
    id: 'ig-6',
    imageType: 'reusability',
    caption: 'Did you know our sets are fully reusable? Gently buff off any dried glue from the nail back, store them back in your clear case, and they are ready for round 2! ♻️💅',
    likes: 105
  }
];

export interface Testimonial {
  id: string;
  name: string;
  handle: string;
  text: string;
  rating: number;
  date: string;
  setPurchased: string;
}

export const mockTestimonials: Testimonial[] = [
  {
    id: 'test-1',
    name: 'Anjali Sharma',
    handle: '@anjali.sharma',
    text: 'Literally obsessed with Crimson Royale! I wore them for my cousin\'s wedding and got so many compliments. People couldn\'t believe they weren\'t acrylic extensions. I took them off after a week and they are still perfectly reusable!',
    rating: 5,
    date: '2 weeks ago',
    setPurchased: 'Crimson Royale (Size M, Glossy)'
  },
  {
    id: 'test-2',
    name: 'Megha Iyer',
    handle: '@meghaiyer_',
    text: 'I ordered a custom set by sending an Instagram DM of a nail art photo I liked. She matched it 100%! The builder process is super easy and the fit is incredibly precise. Buying my third set now.',
    rating: 5,
    date: '1 month ago',
    setPurchased: 'Custom Hand-Painted Gold Leaf (Size S)'
  },
  {
    id: 'test-3',
    name: 'Rhea Sen',
    handle: '@rhea_sen',
    text: 'Blush Whisper is the perfect clean-girl nude. I wear them to office and they look super salon-like. Applying took me exactly 4 minutes. Best purchase of this year.',
    rating: 5,
    date: '3 weeks ago',
    setPurchased: 'Blush Whisper (Size S, Matte)'
  }
];
