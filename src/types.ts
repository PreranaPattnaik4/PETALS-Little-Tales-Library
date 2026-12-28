export type StoryCategory =
  | 'Bedtime Stories'
  | 'Fairy Tales'
  | 'Magical Adventures'
  | 'Nature Stories'
  | 'Animal Stories'
  | 'Friendship & Kindness'
  | 'Dreams & Imagination'
  | 'Classic Tales';

export type StoryAccessStatus = 'free' | 'premium';

export type PublicationStatus = 'published' | 'sample' | 'draft';

export type PageLayout =
  | 'full-illustration'
  | 'half-top'
  | 'half-bottom'
  | 'split-left'
  | 'split-right'
  | 'text-only'
  | 'moral-closing';

export type ImageOrientation = 'portrait' | 'landscape' | 'square';

export type ImagePosition = 'top' | 'bottom' | 'left' | 'right' | 'center' | 'background';

export type AppView = 'home' | 'library' | 'profiles' | 'activities';

export interface Page {
  id: number;
  book_id: number;
  page_number: number;
  image_url: string;
  image_orientation?: ImageOrientation;
  image_position?: ImagePosition;
  layout?: PageLayout;
  content: string;
  caption?: string;
  alt_text?: string;
  illustration_spec?: string;
  audio_url: string;
  timestamps: string;
}

export interface Book {
  id: number;
  story_id: string;
  title: string;
  subtitle: string;
  author: string;
  category: StoryCategory | string;
  age_group: string;
  reading_duration: string;
  page_count: number;
  access_status: StoryAccessStatus;
  cover_url: string;
  description: string;
  final_moral: string;
  publication_status: PublicationStatus;
  language?: string;
  collection?: string;
  featured?: boolean;
  is_popular?: boolean;
  created_at?: string;
  pages?: Page[];
}

export interface Child {
  id: number;
  parent_id: number;
  name: string;
  avatar: string;
  age_group: string;
}

export interface Progress {
  id: number;
  child_id: number;
  book_id: number;
  last_page: number;
  completed: boolean | number;
  updated_at: string;
  title?: string;
  subtitle?: string;
  cover_url?: string;
  category?: string;
  age_group?: string;
  reading_duration?: string;
  page_count?: number;
  access_status?: StoryAccessStatus;
  story_id?: string;
}

export interface StoryInputRecord {
  story_id: string;
  title: string;
  subtitle: string;
  author: string;
  category: StoryCategory;
  description: string;
  cover_url: string;
  age_group: string;
  reading_duration: string;
  access_status: StoryAccessStatus;
  final_moral: string;
  publication_status: PublicationStatus;
  language?: string;
  collection?: string;
  featured?: boolean;
  is_popular?: boolean;
  pages: Array<{
    page_number: number;
    content: string;
    image_url: string;
    image_orientation?: ImageOrientation;
    image_position?: ImagePosition;
    layout: PageLayout;
    caption?: string;
    alt_text?: string;
    illustration_spec?: string;
    audio_url?: string;
    timestamps?: string;
  }>;
}
