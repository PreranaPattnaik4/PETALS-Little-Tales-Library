import React from 'react';
import { motion } from 'motion/react';
import {
  ChevronLeft,
  BookOpen,
  Clock,
  Layers,
  Lock,
  RotateCcw,
  Users,
  Volume2,
  Globe,
} from 'lucide-react';
import { Book, Progress } from '../types';
import { StoryArtwork } from './StoryArtwork';
import { StoryCard } from './StoryCard';

interface StoryDetailsProps {
  book: Book;
  progress?: Progress;
  relatedBooks: Book[];
  progressMap: Map<number, Progress>;
  isBedtime: boolean;
  onBack: () => void;
  onStartReading: (book: Book, startPage?: number) => void;
  onSelectStory: (book: Book) => void;
}

export const StoryDetails: React.FC<StoryDetailsProps> = ({
  book,
  progress,
  relatedBooks,
  progressMap,
  isBedtime,
  onBack,
  onStartReading,
  onSelectStory,
}) => {
  const totalPages = Math.max(1, book.page_count || book.pages?.length || 1);
  const lastPage = progress ? Math.min(totalPages, Math.max(1, progress.last_page)) : 0;
  const isCompleted = Boolean(progress?.completed);
  const hasResumePoint = Boolean(progress && lastPage > 1 && !isCompleted);
  const pct = isCompleted ? 100 : hasResumePoint ? Math.round((lastPage / totalPages) * 100) : 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
      className="space-y-12"
    >
      {/* Back Control */}
      <button
        type="button"
        onClick={onBack}
        className={`inline-flex items-center gap-2 text-sm font-semibold transition-colors cursor-pointer ${
          isBedtime
            ? 'text-indigo-200 hover:text-white'
            : 'text-stone-600 hover:text-stone-900'
        }`}
      >
        <ChevronLeft size={18} />
        Back to Library
      </button>

      {/* Main Story Showcase */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        {/* Large Hardcover Presentation */}
        <div className="lg:col-span-5 flex justify-center lg:justify-start">
          <div className="relative w-full max-w-md aspect-[3/4] rounded-r-2xl rounded-l-md overflow-hidden shadow-2xl border border-black/10">
            <StoryArtwork
              src={book.cover_url}
              title={book.title}
              category={book.category}
              className="w-full h-full"
              fit="cover"
              variant="cover"
              isBedtime={isBedtime}
            />
            {/* Realistic subtle book spine crease */}
            <div
              className="absolute inset-y-0 left-0 w-6 pointer-events-none"
              style={{
                background:
                  'linear-gradient(90deg, rgba(0,0,0,0.28) 0%, rgba(255,255,255,0.12) 45%, rgba(0,0,0,0.08) 72%, transparent 100%)',
              }}
            />
          </div>
        </div>

        {/* Metadata & Introduction */}
        <div className="lg:col-span-7 space-y-8">
          <div className="space-y-3">
            <div
              className={`flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] ${
                isBedtime ? 'text-indigo-300' : 'text-stone-500'
              }`}
            >
              <span>{book.category}</span>
              <span aria-hidden="true">&middot;</span>
              <span>{book.story_id}</span>
              {book.publication_status === 'sample' && (
                <>
                  <span aria-hidden="true">&middot;</span>
                  <span className={isBedtime ? 'text-amber-300' : 'text-amber-800'}>
                    Sample Record
                  </span>
                </>
              )}
            </div>

            <h1 className="font-serif text-4xl sm:text-5xl font-bold leading-tight tracking-tight text-balance">
              {book.title}
            </h1>

            {book.subtitle && (
              <p
                className={`font-story italic text-lg sm:text-xl ${
                  isBedtime ? 'text-indigo-200/85' : 'text-stone-600'
                }`}
              >
                {book.subtitle}
              </p>
            )}

            <p className={`text-sm ${isBedtime ? 'text-indigo-300' : 'text-stone-500'}`}>
              By {book.author}
              {book.collection ? ` · ${book.collection}` : ''}
            </p>
          </div>

          <p
            className={`font-story text-lg leading-relaxed max-w-2xl ${
              isBedtime ? 'text-indigo-100/90' : 'text-stone-700'
            }`}
          >
            {book.description}
          </p>

          {/* Clean Hairline Metadata Definition Grid */}
          <dl
            className={`grid grid-cols-2 sm:grid-cols-4 gap-6 py-6 border-y ${
              isBedtime ? 'border-indigo-800/70' : 'border-stone-200'
            }`}
          >
            <div>
              <dt className={`text-xs flex items-center gap-1.5 mb-1 ${isBedtime ? 'text-indigo-300' : 'text-stone-500'}`}>
                <Users size={13} aria-hidden="true" /> Recommended Age
              </dt>
              <dd className="text-base font-semibold tabular-nums">Ages {book.age_group}</dd>
            </div>
            <div>
              <dt className={`text-xs flex items-center gap-1.5 mb-1 ${isBedtime ? 'text-indigo-300' : 'text-stone-500'}`}>
                <Clock size={13} aria-hidden="true" /> Reading Time
              </dt>
              <dd className="text-base font-semibold">{book.reading_duration}</dd>
            </div>
            <div>
              <dt className={`text-xs flex items-center gap-1.5 mb-1 ${isBedtime ? 'text-indigo-300' : 'text-stone-500'}`}>
                <Layers size={13} aria-hidden="true" /> Length
              </dt>
              <dd className="text-base font-semibold tabular-nums">{totalPages} pages</dd>
            </div>
            <div>
              <dt className={`text-xs flex items-center gap-1.5 mb-1 ${isBedtime ? 'text-indigo-300' : 'text-stone-500'}`}>
                {book.access_status === 'premium' && <Lock size={13} aria-hidden="true" />}
                Access
              </dt>
              <dd
                className={`text-base font-semibold ${
                  book.access_status === 'premium'
                    ? isBedtime
                      ? 'text-amber-300'
                      : 'text-amber-800'
                    : isBedtime
                      ? 'text-emerald-300'
                      : 'text-emerald-800'
                }`}
              >
                {book.access_status === 'premium' ? 'Premium Story' : 'Free Story'}
              </dd>
            </div>
          </dl>

          {/* Saved Progress Bar */}
          {progress && (
            <div className="space-y-2 max-w-md">
              <div className={`flex justify-between text-xs font-medium tabular-nums ${isBedtime ? 'text-indigo-200' : 'text-stone-600'}`}>
                <span>
                  {isCompleted
                    ? 'You finished this story'
                    : `Saved progress: Page ${lastPage} of ${totalPages}`}
                </span>
                <span>{pct}%</span>
              </div>
              <div className={`h-2 rounded-full overflow-hidden ${isBedtime ? 'bg-indigo-800' : 'bg-stone-200'}`}>
                <div className="h-full bg-indigo-600 rounded-full transition-all" style={{ width: `${pct}%` }} />
              </div>
            </div>
          )}

          {/* Primary Actions */}
          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => onStartReading(book, hasResumePoint ? lastPage : 1)}
              className="inline-flex items-center gap-2.5 px-8 py-4 rounded-xl bg-indigo-700 hover:bg-indigo-600 text-white font-semibold text-base shadow-lg shadow-indigo-900/20 transition-colors cursor-pointer whitespace-nowrap"
            >
              <BookOpen size={18} />
              {hasResumePoint ? `Continue from Page ${lastPage}` : isCompleted ? 'Read Again' : 'Start Reading'}
            </button>

            {hasResumePoint && (
              <button
                type="button"
                onClick={() => onStartReading(book, 1)}
                className={`inline-flex items-center gap-2 px-5 py-4 rounded-xl border text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  isBedtime
                    ? 'border-indigo-700 text-indigo-100 hover:bg-indigo-800/50'
                    : 'border-stone-200 text-stone-700 hover:bg-stone-100'
                }`}
              >
                <RotateCcw size={16} />
                Read from Page 1
              </button>
            )}
          </div>

          {/* Closing Moral Note & Upcoming Features */}
          <div
            className={`pt-6 border-t space-y-3 text-sm ${
              isBedtime ? 'border-indigo-800/60 text-indigo-200/80' : 'border-stone-200 text-stone-600'
            }`}
          >
            {book.final_moral && (
              <p>
                <span className="font-semibold">Closing Takeaway:</span> This storybook concludes with a dedicated moral &amp; reflection page.
              </p>
            )}
            <div className="flex flex-wrap gap-x-6 gap-y-2 text-xs opacity-80">
              <span className="inline-flex items-center gap-1.5">
                <Volume2 size={14} aria-hidden="true" />
                Audio narration &middot; Coming soon
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Globe size={14} aria-hidden="true" />
                Additional languages &middot; Coming soon
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Related Stories */}
      {relatedBooks.length > 0 && (
        <section
          className={`space-y-6 pt-10 border-t ${
            isBedtime ? 'border-indigo-800/60' : 'border-stone-200'
          }`}
        >
          <h2 className="font-serif text-2xl sm:text-3xl font-bold">More Stories to Explore</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {relatedBooks.map((item) => (
              <StoryCard
                key={item.id}
                book={item}
                isBedtime={isBedtime}
                progress={progressMap.get(item.id)}
                onSelect={onSelectStory}
                onReadNow={onStartReading}
              />
            ))}
          </div>
        </section>
      )}
    </motion.div>
  );
};
