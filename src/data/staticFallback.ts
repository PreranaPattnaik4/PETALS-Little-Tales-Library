import { Book, Child, Page, Progress } from '../types';
import { ORIGINAL_STORIES_PART_1, type SeedStoryData } from './storiesPart1';
import { ORIGINAL_STORIES_PART_2 } from './storiesPart2';

const CHILDREN_STORAGE_KEY = 'petals_static_children_v1';
const PROGRESS_STORAGE_KEY = 'petals_static_progress_v1';

const ALL_SEED_STORIES: SeedStoryData[] = [
  ...ORIGINAL_STORIES_PART_1,
  ...ORIGINAL_STORIES_PART_2,
];

export const STATIC_FALLBACK_BOOKS: Book[] = ALL_SEED_STORIES.map((story, idx) => {
  const bookId = idx + 1;
  const pages: Page[] = story.pages.map((p, pageIdx) => ({
    id: bookId * 100 + pageIdx + 1,
    book_id: bookId,
    page_number: p.page_number,
    image_url: p.image_url,
    image_orientation: p.image_orientation,
    image_position: p.image_position,
    layout: p.layout,
    content: p.content,
    caption: p.caption ?? '',
    alt_text: p.alt_text ?? '',
    illustration_spec: p.illustration_spec ?? '',
    audio_url: '',
    timestamps: '[]',
  }));

  return {
    id: bookId,
    story_id: story.story_id,
    title: story.title,
    subtitle: story.subtitle,
    author: story.author,
    category: story.category,
    age_group: story.age_group,
    reading_duration: story.reading_duration,
    page_count: pages.length,
    access_status: story.access_status,
    cover_url: story.cover_url,
    description: story.description,
    final_moral: story.final_moral,
    publication_status: story.publication_status,
    language: story.language,
    collection: story.collection,
    featured: story.featured,
    is_popular: story.is_popular,
    pages,
  };
});

const DEFAULT_CHILDREN: Child[] = [
  { id: 1, parent_id: 1, name: 'Leo', avatar: '', age_group: '3-5' },
  { id: 2, parent_id: 1, name: 'Maya', avatar: '', age_group: '6-8' },
];

export function getStaticChildren(): Child[] {
  if (typeof window === 'undefined') return DEFAULT_CHILDREN;
  try {
    const raw = window.localStorage.getItem(CHILDREN_STORAGE_KEY);
    if (!raw) {
      window.localStorage.setItem(CHILDREN_STORAGE_KEY, JSON.stringify(DEFAULT_CHILDREN));
      return DEFAULT_CHILDREN;
    }
    const parsed = JSON.parse(raw) as Child[];
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : DEFAULT_CHILDREN;
  } catch {
    return DEFAULT_CHILDREN;
  }
}

export function addStaticChild(name: string, ageGroup: string): Child {
  const existing = getStaticChildren();
  const nextId = existing.reduce((max, c) => Math.max(max, c.id), 0) + 1;
  const created: Child = {
    id: nextId,
    parent_id: 1,
    name: name.trim().slice(0, 40),
    avatar: '',
    age_group: ageGroup,
  };
  const updated = [...existing, created];
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(CHILDREN_STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // Ignore storage quota errors
    }
  }
  return created;
}

export function getStaticProgress(childId: number): Progress[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(PROGRESS_STORAGE_KEY);
    if (!raw) return [];
    const all = JSON.parse(raw) as Progress[];
    if (!Array.isArray(all)) return [];
    return all
      .filter((p) => p.child_id === childId)
      .sort((a, b) => new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime());
  } catch {
    return [];
  }
}

export function saveStaticProgress(
  childId: number,
  bookId: number,
  lastPage: number,
  completed: boolean
): void {
  if (typeof window === 'undefined') return;
  try {
    const raw = window.localStorage.getItem(PROGRESS_STORAGE_KEY);
    const all: Progress[] = raw ? (JSON.parse(raw) as Progress[]) : [];
    const safeList = Array.isArray(all) ? all : [];
    const now = new Date().toISOString();
    const book = STATIC_FALLBACK_BOOKS.find((b) => b.id === bookId);
    const idx = safeList.findIndex((p) => p.child_id === childId && p.book_id === bookId);

    const record: Progress = {
      id: idx >= 0 ? safeList[idx].id : Date.now(),
      child_id: childId,
      book_id: bookId,
      last_page: lastPage,
      completed,
      updated_at: now,
      title: book?.title,
      subtitle: book?.subtitle,
      cover_url: book?.cover_url,
      category: book?.category,
      age_group: book?.age_group,
      reading_duration: book?.reading_duration,
      page_count: book?.page_count,
      access_status: book?.access_status,
      story_id: book?.story_id,
    };

    const next = [
      record,
      ...safeList.filter((p) => !(p.child_id === childId && p.book_id === bookId)),
    ];
    window.localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Ignore storage quota errors
  }
}
