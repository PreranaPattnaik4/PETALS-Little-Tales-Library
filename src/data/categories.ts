import { StoryCategory } from '../types';

export interface CategoryMeta {
  name: StoryCategory;
  shortLabel: string;
  description: string;
  jacketGradient: string;
  accentHex: string;
  textHex: string;
}

export const STORY_CATEGORIES: CategoryMeta[] = [
  {
    name: 'Bedtime Stories',
    shortLabel: 'Bedtime',
    description: 'Gentle wind-down tales for calm evenings and restful sleep.',
    jacketGradient: 'linear-gradient(160deg, #1e2a5a 0%, #312e81 55%, #172044 100%)',
    accentHex: '#f4d58d',
    textHex: '#f8f5ec',
  },
  {
    name: 'Fairy Tales',
    shortLabel: 'Fairy Tales',
    description: 'Enchanted woods, timeless wonders, and storybook folklore.',
    jacketGradient: 'linear-gradient(160deg, #2d4c3b 0%, #3f6a4f 55%, #1e3528 100%)',
    accentHex: '#f3d9a4',
    textHex: '#faf7f0',
  },
  {
    name: 'Magical Adventures',
    shortLabel: 'Adventures',
    description: 'Lantern-lit voyages, curious quests, and brave discoveries.',
    jacketGradient: 'linear-gradient(160deg, #223b66 0%, #345b8f 55%, #172742 100%)',
    accentHex: '#f6c87a',
    textHex: '#faf7f0',
  },
  {
    name: 'Nature Stories',
    shortLabel: 'Nature',
    description: 'Sunlit meadows, rain-washed leaves, and the quiet beauty outdoors.',
    jacketGradient: 'linear-gradient(160deg, #4b5d3a 0%, #6e7f4f 55%, #2d3823 100%)',
    accentHex: '#f5e1a4',
    textHex: '#fbf8f1',
  },
  {
    name: 'Animal Stories',
    shortLabel: 'Animals',
    description: 'Warm tales starring woodland creatures, birds, and gentle companions.',
    jacketGradient: 'linear-gradient(160deg, #6c462f 0%, #8b5e3c 55%, #472c1c 100%)',
    accentHex: '#f2d398',
    textHex: '#fbf7ef',
  },
  {
    name: 'Friendship & Kindness',
    shortLabel: 'Friendship',
    description: 'Stories celebrating empathy, sharing, listening, and care.',
    jacketGradient: 'linear-gradient(160deg, #5d4954 0%, #7d6269 55%, #3d2e36 100%)',
    accentHex: '#f4d9c6',
    textHex: '#fdf8f5',
  },
  {
    name: 'Dreams & Imagination',
    shortLabel: 'Imagination',
    description: 'Starry attic windows, floating worlds, and limitless curiosity.',
    jacketGradient: 'linear-gradient(160deg, #322f5b 0%, #524b82 55%, #201e3c 100%)',
    accentHex: '#ebd6a7',
    textHex: '#f9f6ff',
  },
  {
    name: 'Classic Tales',
    shortLabel: 'Classics',
    description: 'Enduring fables and beloved reading traditions reimagined for young readers.',
    jacketGradient: 'linear-gradient(160deg, #4f3a2e 0%, #6d5243 55%, #33251d 100%)',
    accentHex: '#e9c88b',
    textHex: '#faf5ec',
  },
];

export const CATEGORY_NAMES: StoryCategory[] = STORY_CATEGORIES.map((c) => c.name);

export const AGE_GROUPS = ['3-5', '4-7', '6-8', '6-10'] as const;

export function getCategoryMeta(category: string): CategoryMeta {
  const normalized = category.toLowerCase().trim();
  const exact = STORY_CATEGORIES.find(
    (c) =>
      c.name.toLowerCase() === normalized ||
      c.shortLabel.toLowerCase() === normalized ||
      c.name.toLowerCase().includes(normalized)
  );
  return exact ?? STORY_CATEGORIES[0];
}
