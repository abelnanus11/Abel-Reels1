export const reelCategories = [
  'Talking Head / Authority',
  'Viral Hooks & Clips',
  'Cinematic / B-Roll',
  'E-Commerce & Product Ads',
  'Fitness & Lifestyle',
  'Real Estate & Luxury',
  'Motion Graphics / Edits',
  'Tutorials & Educational',
  'UGC & Testimonials',
  'Event & Highlight Recaps',
] as const;

export type ReelCategory = (typeof reelCategories)[number];

export type Reel = {
  id: string;
  title: string;
  category: ReelCategory;
  youtubeId: string;
};

// Copy and paste an object below to add another reel, then replace its four values.
// Keep category exactly matched to one of the names in reelCategories for the filter to include it.
export const reels: Reel[] = [
  {
    id: '01',
    title: 'The authority opener',
    category: 'Talking Head / Authority',
    youtubeId: 'dQw4w9WgXcQ',
  },
  {
    id: '02',
    title: 'The first three seconds',
    category: 'Viral Hooks & Clips',
    youtubeId: 'jNQXAC9IVRw',
  },
  {
    id: '03',
    title: 'Light, texture, movement',
    category: 'Cinematic / B-Roll',
    youtubeId: 'aqz-KE-bpKQ',
  },
  {
    id: '04',
    title: 'Make the product the story',
    category: 'E-Commerce & Product Ads',
    youtubeId: 'ScMzIvxBSi4',
  },
  {
    id: '05',
    title: 'Energy that keeps moving',
    category: 'Fitness & Lifestyle',
    youtubeId: 'M7lc1UVf-VE',
  },
  {
    id: '06',
    title: 'The space sells itself',
    category: 'Real Estate & Luxury',
    youtubeId: 'ysz5S6PUM-U',
  },
  {
    id: '07',
    title: 'Motion with a point of view',
    category: 'Motion Graphics / Edits',
    youtubeId: '9bZkp7q19f0',
  },
  {
    id: '08',
    title: 'Teach it simply',
    category: 'Tutorials & Educational',
    youtubeId: 'kJQP7kiw5Fk',
  },
  {
    id: '09',
    title: 'Real people, real proof',
    category: 'UGC & Testimonials',
    youtubeId: '3JZ_D3ELwOQ',
  },
  {
    id: '10',
    title: 'The night in 30 seconds',
    category: 'Event & Highlight Recaps',
    youtubeId: 'fJ9rUzIMcZQ',
  },
];
