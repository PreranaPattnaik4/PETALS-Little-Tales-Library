import { StoryInputRecord } from '../types';

/**
 * Story Catalogue Expansion Template (supports 50+ stories)
 * ----------------------------------------------------------
 * In Phase 2, add final story records matching `StoryInputRecord`
 * and submit them via `POST /api/books` (or add them to the backend
 * seed catalogue in `server.ts`). The Story Library, Story Details
 * screen, and Flipbook Reader will render every new record and page
 * layout automatically with zero UI code changes.
 *
 * Supported `layout` values for individual pages:
 * - 'full-illustration' : Large full-bleed framed artwork (optional caption)
 * - 'half-top'          : Illustration on top half, prose below
 * - 'half-bottom'       : Prose on top half, illustration below
 * - 'split-left'        : Illustration left, prose right
 * - 'split-right'       : Prose left, illustration right
 * - 'text-only'         : Classic storybook prose page with drop cap
 * - 'moral-closing'     : Final takeaway / moral card at the end of the story
 */
export const STORY_RECORD_TEMPLATE: StoryInputRecord = {
  story_id: 'MMS-TEMPLATE-001',
  title: 'Example Story Title',
  subtitle: 'A short subtitle shown on the details screen',
  author: 'Author Name',
  category: 'Bedtime Stories',
  description: 'A brief one- or two-sentence introduction for the catalogue card and story details screen.',
  cover_url: 'https://example.com/cover.jpg',
  age_group: '3-5',
  reading_duration: '4 min read',
  access_status: 'free',
  final_moral: 'A short closing takeaway displayed on the final page of the flipbook.',
  publication_status: 'draft',
  language: 'en',
  collection: 'PETALS Little Tales',
  featured: false,
  pages: [
    {
      page_number: 1,
      layout: 'full-illustration',
      image_url: 'https://example.com/page-1.jpg',
      image_orientation: 'landscape',
      image_position: 'center',
      content: 'Opening illustration or short introductory line.',
      alt_text: 'Description of page 1 illustration',
      audio_url: '',
      timestamps: '[]',
    },
    {
      page_number: 2,
      layout: 'split-left',
      image_url: 'https://example.com/page-2.jpg',
      image_orientation: 'portrait',
      image_position: 'left',
      content: 'Story prose positioned cleanly beside the framed illustration.',
      alt_text: 'Description of page 2 illustration',
      audio_url: '',
      timestamps: '[]',
    },
    {
      page_number: 3,
      layout: 'moral-closing',
      image_url: '',
      content: 'The moral or takeaway of the story.',
      audio_url: '',
      timestamps: '[]',
    },
  ],
};
