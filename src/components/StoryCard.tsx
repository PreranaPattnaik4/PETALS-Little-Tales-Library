import React from 'react';
import { motion } from 'motion/react';
import { BookOpen, Lock } from 'lucide-react';
import { Book, Progress } from '../types';
import { StoryArtwork } from './StoryArtwork';

interface StoryCardProps {
  book: Book;
  isBedtime: boolean;
  progress?: Progress;
  onSelect: (book: Book) => void;
  onReadNow: (book: Book, startPage?: number) => void;
}

export const StoryCard: React.FC<StoryCardProps> = ({
  book,
  isBedtime,
  progress,
  onSelect,
  onReadNow,
}) => {
  const totalPages = Math.max(1, book.page_count || book.pages?.length || 1);
  const lastPage = progress ? Math.min(totalPages, Math.max(1, progress.last_page)) : 0;
  const isCompleted = Boolean(progress?.completed);
  const hasStarted = Boolean(progress && lastPage >= 1 && !isCompleted);
  const percent = isCompleted
    ? 100
    : hasStarted
      ? Math.round((lastPage / totalPages) * 100)
      : 0;

  return (
    <motion.article
      whileHover={{ y: -4 }}
      transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
      className={`group flex flex-col rounded-2xl overflow-hidden border transition-shadow duration-200 ${
        isBedtime
          ? 'bg-indigo-900/35 border-indigo-800/60 hover:border-indigo-500/70'
          : 'bg-white border-stone-200/80 shadow-sm hover:shadow-lg'
      }`}
    >
      {/* Clickable Cover */}
      <button
        type="button"
        onClick={() => onSelect(book)}
        className="relative aspect-[3/4] w-full text-left overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-inset cursor-pointer"
        aria-label={`View details for ${book.title}`}
      >
        <StoryArtwork
          src={book.cover_url}
          title={book.title}
          category={book.category}
          className="w-full h-full transition-transform duration-500 group-hover:scale-[1.04]"
          fit="cover"
          variant="cover"
          isBedtime={isBedtime}
        />

        {/* Subtle bottom scrim only for reading progress if active */}
        {percent > 0 && (
          <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/75 via-black/30 to-transparent flex flex-col justify-end p-3">
            <div className="flex items-center justify-between text-[11px] font-medium text-white/95 mb-1.5 tabular-nums">
              <span>{isCompleted ? 'Completed' : `Page ${lastPage} of ${totalPages}`}</span>
              <span>{percent}%</span>
            </div>
            <div className="h-1 w-full rounded-full bg-white/30 overflow-hidden">
              <div
                className="h-full rounded-full bg-amber-300 transition-all duration-300"
                style={{ width: `${percent}%` }}
              />
            </div>
          </div>
        )}
      </button>

      {/* Card Body */}
      <div className="flex flex-col flex-1 p-5">
        {/* Quiet unboxed kicker metadata */}
        <div
          className={`flex items-center justify-between gap-2 text-xs mb-2 ${
            isBedtime ? 'text-indigo-300' : 'text-stone-500'
          }`}
        >
          <span className="truncate font-medium">{book.category}</span>
          <span
            className={`shrink-0 font-semibold inline-flex items-center gap-1 ${
              book.access_status === 'premium'
                ? isBedtime
                  ? 'text-amber-300'
                  : 'text-amber-800'
                : isBedtime
                  ? 'text-emerald-300'
                  : 'text-emerald-800'
            }`}
          >
            {book.access_status === 'premium' && <Lock size={11} aria-hidden="true" />}
            {book.access_status === 'premium' ? 'Premium' : 'Free'}
          </span>
        </div>

        <button
          type="button"
          onClick={() => onSelect(book)}
          className={`text-left font-serif text-xl font-bold leading-snug line-clamp-2 hover:underline underline-offset-4 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 rounded-sm ${
            isBedtime ? 'text-indigo-50' : 'text-stone-900'
          }`}
        >
          {book.title}
        </button>

        <p
          className={`text-sm leading-relaxed mt-2 line-clamp-2 flex-1 ${
            isBedtime ? 'text-indigo-200/80' : 'text-stone-600'
          }`}
        >
          {book.description}
        </p>

        {/* Unboxed story metadata */}
        <div
          className={`flex flex-wrap items-center gap-x-2 gap-y-1 text-xs mt-4 pt-3 border-t tabular-nums ${
            isBedtime
              ? 'text-indigo-300 border-indigo-800/60'
              : 'text-stone-500 border-stone-200/80'
          }`}
        >
          <span>Ages {book.age_group}</span>
          <span aria-hidden="true">&middot;</span>
          <span>{book.reading_duration}</span>
          <span aria-hidden="true">&middot;</span>
          <span>{totalPages} pages</span>
        </div>

        {/* Action row */}
        <div className="flex items-center gap-2 mt-4">
          <button
            type="button"
            onClick={() => onReadNow(book, hasStarted ? lastPage : 1)}
            className={`flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold whitespace-nowrap transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 ${
              isBedtime
                ? 'bg-indigo-600 hover:bg-indigo-500 text-white'
                : 'bg-indigo-700 hover:bg-indigo-600 text-white'
            }`}
          >
            <BookOpen size={15} aria-hidden="true" />
            {hasStarted ? 'Resume' : 'Read Now'}
          </button>
          <button
            type="button"
            onClick={() => onSelect(book)}
            className={`px-3.5 py-2.5 rounded-xl text-sm font-medium whitespace-nowrap border transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 ${
              isBedtime
                ? 'border-indigo-700 text-indigo-200 hover:bg-indigo-800/60'
                : 'border-stone-200 text-stone-700 hover:bg-stone-100'
            }`}
          >
            Details
          </button>
        </div>
      </div>
    </motion.article>
  );
};
