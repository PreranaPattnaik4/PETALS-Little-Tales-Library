import React, { useState, useEffect, useMemo, useRef, useCallback } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import {
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Minimize2,
  Moon,
  Sun,
  X,
  RotateCcw,
  Volume2,
} from 'lucide-react';
import { Book, Page } from '../types';
import { StoryArtwork } from './StoryArtwork';

interface FlipbookReaderProps {
  book: Book;
  initialPage?: number; // 1-indexed page number
  isBedtime: boolean;
  onToggleBedtime: () => void;
  onClose: () => void;
  onSaveProgress: (bookId: number, lastPage: number, completed: boolean) => void;
}

function useIsSpreadViewport(): boolean {
  const [isSpread, setIsSpread] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 1024 : true
  );

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const handle = () => setIsSpread(mq.matches);
    handle();
    mq.addEventListener('change', handle);
    return () => mq.removeEventListener('change', handle);
  }, []);

  return isSpread;
}

interface BookPageSheetProps {
  page: Page;
  book: Book;
  isBedtime: boolean;
  side: 'single' | 'left' | 'right';
  isFirstTextPage?: boolean;
  onRestart?: () => void;
  onExit?: () => void;
}

const BookPageSheet: React.FC<BookPageSheetProps> = ({
  page,
  book,
  isBedtime,
  side,
  isFirstTextPage = false,
  onRestart,
  onExit,
}) => {
  const layout = page.layout || (page.image_url ? 'half-top' : 'text-only');
  const paperClass = isBedtime
    ? 'storybook-paper-night text-indigo-50'
    : 'storybook-paper text-stone-800';
  const mutedClass = isBedtime ? 'text-indigo-300/80' : 'text-stone-500';
  const dividerClass = isBedtime ? 'border-indigo-400/20' : 'border-stone-300/80';

  const sidePadding =
    side === 'left'
      ? 'pl-7 sm:pl-10 pr-8 sm:pr-12'
      : side === 'right'
        ? 'pl-8 sm:pl-12 pr-7 sm:pr-10'
        : 'px-6 sm:px-10';

  return (
    <div
      className={`relative flex flex-col justify-between h-full w-full py-6 sm:py-8 ${sidePadding} ${paperClass} overflow-y-auto`}
    >
      {/* Top quiet running header */}
      <div className={`flex items-center justify-between text-[11px] tracking-[0.14em] uppercase pb-3 ${mutedClass}`}>
        <span className="truncate max-w-[75%]">{side === 'right' ? book.category : book.title}</span>
        {page.caption && layout !== 'moral-closing' && (
          <span className="hidden sm:inline truncate max-w-[40%] normal-case tracking-normal italic opacity-75">
            {page.caption}
          </span>
        )}
      </div>

      {/* Main flexible layout body */}
      <div className="flex-1 flex flex-col justify-center min-h-0 my-2">
        {layout === 'full-illustration' && (
          <div className="flex flex-col gap-4 h-full min-h-[280px]">
            <div className="flex-1 min-h-0 flex items-center justify-center rounded-xl overflow-hidden">
              <StoryArtwork
                src={page.image_url}
                title={book.title}
                category={book.category}
                alt={page.alt_text || `${book.title} page ${page.page_number}`}
                className="w-full h-full max-h-[54vh] rounded-xl"
                fit="contain"
                variant="page"
                isBedtime={isBedtime}
              />
            </div>
            {page.content && (
              <p className="font-story text-base sm:text-lg leading-relaxed text-center max-w-prose mx-auto px-2">
                {page.content}
              </p>
            )}
          </div>
        )}

        {layout === 'half-top' && (
          <div className="flex flex-col gap-5 h-full justify-between">
            <div className="flex-[1.2] min-h-[180px] flex items-center justify-center">
              <StoryArtwork
                src={page.image_url}
                title={book.title}
                category={book.category}
                alt={page.alt_text || `${book.title} page ${page.page_number}`}
                className="w-full h-full max-h-[36vh] rounded-xl"
                fit="contain"
                variant="page"
                isBedtime={isBedtime}
              />
            </div>
            <div className="flex-[0.8] flex items-center justify-center">
              <p
                className={`font-story text-[15.5px] sm:text-base lg:text-[17px] leading-[1.72] max-w-[46ch] ${
                  isFirstTextPage ? 'storybook-dropcap' : ''
                }`}
              >
                {page.content}
              </p>
            </div>
          </div>
        )}

        {layout === 'half-bottom' && (
          <div className="flex flex-col gap-5 h-full justify-between">
            <div className="flex-[0.8] flex items-center justify-center">
              <p
                className={`font-story text-[15.5px] sm:text-base lg:text-[17px] leading-[1.72] max-w-[46ch] ${
                  isFirstTextPage ? 'storybook-dropcap' : ''
                }`}
              >
                {page.content}
              </p>
            </div>
            <div className="flex-[1.2] min-h-[180px] flex items-center justify-center">
              <StoryArtwork
                src={page.image_url}
                title={book.title}
                category={book.category}
                alt={page.alt_text || `${book.title} page ${page.page_number}`}
                className="w-full h-full max-h-[36vh] rounded-xl"
                fit="contain"
                variant="page"
                isBedtime={isBedtime}
              />
            </div>
          </div>
        )}

        {(layout === 'split-left' || layout === 'split-right') &&
          (side === 'single' ? (
            <div
              className={`grid grid-cols-1 sm:grid-cols-2 gap-6 items-center h-full ${
                layout === 'split-right' ? 'sm:[&>*:first-child]:order-2' : ''
              }`}
            >
              <div className="flex items-center justify-center h-full min-h-[200px]">
                <StoryArtwork
                  src={page.image_url}
                  title={book.title}
                  category={book.category}
                  alt={page.alt_text || `${book.title} page ${page.page_number}`}
                  className="w-full h-full max-h-[48vh] rounded-xl"
                  fit="contain"
                  variant="page"
                  isBedtime={isBedtime}
                />
              </div>
              <div className="flex items-center justify-center">
                <p
                  className={`font-story text-base sm:text-lg leading-[1.75] max-w-[38ch] ${
                    isFirstTextPage ? 'storybook-dropcap' : ''
                  }`}
                >
                  {page.content}
                </p>
              </div>
            </div>
          ) : (
            <div
              className={`flex flex-col gap-5 h-full justify-between ${
                layout === 'split-right' ? 'flex-col-reverse' : ''
              }`}
            >
              <div className="flex-[1.2] min-h-0 flex items-center justify-center">
                <StoryArtwork
                  src={page.image_url}
                  title={book.title}
                  category={book.category}
                  alt={page.alt_text || `${book.title} page ${page.page_number}`}
                  className="w-full h-full max-h-[38vh] rounded-xl"
                  fit="contain"
                  variant="page"
                  isBedtime={isBedtime}
                />
              </div>
              <div className="flex-[0.8] flex items-center justify-center px-1">
                <p
                  className={`font-story text-[15.5px] sm:text-base lg:text-[17px] leading-[1.72] max-w-[46ch] ${
                    isFirstTextPage ? 'storybook-dropcap' : ''
                  }`}
                >
                  {page.content}
                </p>
              </div>
            </div>
          ))}

        {layout === 'text-only' && (
          <div className="flex flex-col items-center justify-center h-full py-6 px-2">
            <div className={`w-12 h-px mb-8 ${isBedtime ? 'bg-amber-300/50' : 'bg-amber-800/40'}`} />
            <p
              className={`font-story text-xl sm:text-2xl leading-[1.85] max-w-[36ch] ${
                isFirstTextPage ? 'storybook-dropcap' : 'text-center'
              }`}
            >
              {page.content}
            </p>
            <div className={`w-12 h-px mt-8 ${isBedtime ? 'bg-amber-300/50' : 'bg-amber-800/40'}`} />
          </div>
        )}

        {layout === 'moral-closing' && (
          <div className="flex flex-col items-center justify-center h-full text-center px-4 py-6">
            <div
              className={`max-w-md w-full py-8 px-6 sm:px-8 border-y ${dividerClass} space-y-5`}
            >
              <p className={`text-xs uppercase tracking-[0.22em] font-semibold ${mutedClass}`}>
                The End
              </p>
              <h3 className="font-serif text-2xl sm:text-3xl font-bold">
                Story Takeaway
              </h3>
              <p className="font-story italic text-lg sm:text-xl leading-relaxed">
                &ldquo;{page.content || book.final_moral}&rdquo;
              </p>
            </div>

            {(onRestart || onExit) && (
              <div className="flex flex-wrap items-center justify-center gap-3 mt-8">
                {onRestart && (
                  <button
                    type="button"
                    onClick={onRestart}
                    className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border text-sm font-semibold transition-colors cursor-pointer ${
                      isBedtime
                        ? 'border-indigo-500/50 text-indigo-100 hover:bg-indigo-800/60'
                        : 'border-stone-300 text-stone-800 hover:bg-stone-200/60'
                    }`}
                  >
                    <RotateCcw size={15} /> Read Again
                  </button>
                )}
                {onExit && (
                  <button
                    type="button"
                    onClick={onExit}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-700 hover:bg-indigo-600 text-white text-sm font-semibold transition-colors cursor-pointer"
                  >
                    Back to Library
                  </button>
                )}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Bottom folio page number */}
      <div
        className={`pt-3 flex items-center text-xs tabular-nums ${mutedClass} ${
          side === 'left'
            ? 'justify-start'
            : side === 'right'
              ? 'justify-end'
              : 'justify-center'
        }`}
      >
        <span>{page.page_number}</span>
      </div>
    </div>
  );
};

export const FlipbookReader: React.FC<FlipbookReaderProps> = ({
  book,
  initialPage = 1,
  isBedtime,
  onToggleBedtime,
  onClose,
  onSaveProgress,
}) => {
  const isSpread = useIsSpreadViewport();
  const prefersReducedMotion = useReducedMotion();
  const rootRef = useRef<HTMLDivElement | null>(null);
  const touchStartX = useRef<number | null>(null);

  // Fallback closing page if a book has no explicit pages yet
  const pages: Page[] = useMemo(() => {
    if (book.pages && book.pages.length > 0) {
      return [...book.pages].sort((a, b) => a.page_number - b.page_number);
    }
    return [
      {
        id: 0,
        book_id: book.id,
        page_number: 1,
        image_url: book.cover_url,
        layout: 'full-illustration',
        content: book.description || 'Story pages will appear here once added.',
        audio_url: '',
        timestamps: '[]',
      },
      {
        id: 1,
        book_id: book.id,
        page_number: 2,
        image_url: '',
        layout: 'moral-closing',
        content: book.final_moral || 'Final takeaway will appear here.',
        audio_url: '',
        timestamps: '[]',
      },
    ];
  }, [book]);

  const totalPages = pages.length;
  const clampedInitialIndex = Math.min(totalPages - 1, Math.max(0, initialPage - 1));

  // Track current active index (in spread mode, always aligned to left page of spread)
  const [pageIndex, setPageIndex] = useState<number>(
    isSpread ? Math.floor(clampedInitialIndex / 2) * 2 : clampedInitialIndex
  );
  const [direction, setDirection] = useState<number>(1);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);

  // Re-align index cleanly when switching between spread and single-page view
  useEffect(() => {
    if (isSpread) {
      setPageIndex((prev) => Math.floor(prev / 2) * 2);
    }
  }, [isSpread]);

  const step = isSpread ? 2 : 1;
  const maxStartIndex = isSpread
    ? Math.floor((totalPages - 1) / 2) * 2
    : totalPages - 1;

  const canPrev = pageIndex > 0;
  const canNext = pageIndex < maxStartIndex;

  const currentLeftPage = pages[pageIndex];
  const currentRightPage = isSpread ? pages[pageIndex + 1] : undefined;
  const highestVisiblePage = Math.min(
    totalPages,
    isSpread && currentRightPage ? pageIndex + 2 : pageIndex + 1
  );
  const progressPercent = Math.round((highestVisiblePage / totalPages) * 100);
  const isLastView = highestVisiblePage >= totalPages;

  // Save reading progress whenever active view changes
  useEffect(() => {
    onSaveProgress(book.id, highestVisiblePage, isLastView);
  }, [book.id, highestVisiblePage, isLastView, onSaveProgress]);

  const goNext = useCallback(() => {
    if (!canNext) return;
    setDirection(1);
    setPageIndex((prev) => Math.min(maxStartIndex, prev + step));
  }, [canNext, maxStartIndex, step]);

  const goPrev = useCallback(() => {
    if (!canPrev) return;
    setDirection(-1);
    setPageIndex((prev) => Math.max(0, prev - step));
  }, [canPrev, step]);

  const restartBook = useCallback(() => {
    setDirection(-1);
    setPageIndex(0);
  }, []);

  // Keyboard navigation
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        goNext();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        goPrev();
      } else if (e.key === 'Escape' && !document.fullscreenElement) {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [goNext, goPrev, onClose]);

  // Fullscreen sync
  useEffect(() => {
    const onFsChange = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  const toggleFullscreen = async () => {
    try {
      if (!document.fullscreenElement && rootRef.current?.requestFullscreen) {
        await rootRef.current.requestFullscreen();
      } else if (document.fullscreenElement && document.exitFullscreen) {
        await document.exitFullscreen();
      } else {
        setIsFullscreen((v) => !v);
      }
    } catch {
      setIsFullscreen((v) => !v);
    }
  };

  // Touch swipe navigation for tablet & mobile
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };
  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = touchStartX.current - endX;
    touchStartX.current = null;
    if (Math.abs(delta) > 55) {
      if (delta > 0) goNext();
      else goPrev();
    }
  };

  const turnVariants = prefersReducedMotion
    ? {
        enter: { opacity: 0 },
        center: { opacity: 1 },
        exit: { opacity: 0 },
      }
    : {
        enter: (dir: number) => ({
          rotateY: dir > 0 ? 18 : -18,
          opacity: 0,
          scale: 0.985,
          x: dir > 0 ? 36 : -36,
        }),
        center: {
          rotateY: 0,
          opacity: 1,
          scale: 1,
          x: 0,
        },
        exit: (dir: number) => ({
          rotateY: dir > 0 ? -18 : 18,
          opacity: 0,
          scale: 0.985,
          x: dir > 0 ? -36 : 36,
        }),
      };

  const spreadLabel =
    isSpread && currentRightPage
      ? `Pages ${pageIndex + 1}–${pageIndex + 2} of ${totalPages}`
      : `Page ${pageIndex + 1} of ${totalPages}`;

  const totalSpreads = isSpread ? Math.ceil(totalPages / 2) : totalPages;
  const activeSpreadIdx = isSpread ? Math.floor(pageIndex / 2) : pageIndex;

  return (
    <motion.div
      ref={rootRef}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      className={`fixed inset-0 z-50 flex flex-col select-none ${
        isBedtime
          ? 'bg-[#121020] text-indigo-50'
          : 'bg-[#ebe4d6] text-stone-900'
      }`}
      role="dialog"
      aria-modal="true"
      aria-label={`Flipbook reader: ${book.title}`}
    >
      {/* Top Minimal Reader Bar */}
      <header
        className={`flex items-center justify-between gap-4 px-4 sm:px-8 py-3.5 border-b backdrop-blur-md shrink-0 ${
          isBedtime
            ? 'bg-white/5 border-white/10'
            : 'bg-white/55 border-white/60'
        }`}
      >
        <button
          type="button"
          onClick={onClose}
          className={`inline-flex items-center gap-2 px-3 py-2 rounded-xl text-sm font-semibold whitespace-nowrap transition-colors cursor-pointer ${
            isBedtime
              ? 'text-indigo-200 hover:bg-white/10'
              : 'text-stone-700 hover:bg-stone-200/80'
          }`}
        >
          <X size={18} />
          <span className="hidden sm:inline">Exit Reader</span>
        </button>

        <div className="text-center min-w-0">
          <h2 className="font-serif font-bold text-base sm:text-lg truncate">
            {book.title}
          </h2>
          <p className={`text-xs tabular-nums ${isBedtime ? 'text-indigo-300' : 'text-stone-500'}`}>
            {spreadLabel}
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onToggleBedtime}
            className={`p-2 rounded-xl transition-colors cursor-pointer ${
              isBedtime
                ? 'bg-indigo-800/80 text-amber-300 hover:bg-indigo-700'
                : 'text-stone-600 hover:bg-stone-200/80'
            }`}
            aria-label={isBedtime ? 'Switch to day reading theme' : 'Switch to bedtime reading theme'}
            title={isBedtime ? 'Day theme' : 'Bedtime theme'}
          >
            {isBedtime ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <button
            type="button"
            onClick={toggleFullscreen}
            className={`p-2 rounded-xl transition-colors cursor-pointer ${
              isBedtime
                ? 'text-indigo-200 hover:bg-white/10'
                : 'text-stone-600 hover:bg-stone-200/80'
            }`}
            aria-label={isFullscreen ? 'Exit fullscreen' : 'Enter fullscreen'}
            title={isFullscreen ? 'Exit fullscreen' : 'Fullscreen'}
          >
            {isFullscreen ? <Minimize2 size={18} /> : <Maximize2 size={18} />}
          </button>
        </div>
      </header>

      {/* Reading Progress Thin Hairline Bar */}
      <div className={`h-1 w-full shrink-0 ${isBedtime ? 'bg-indigo-950' : 'bg-stone-300/60'}`}>
        <div
          className={`h-full transition-all duration-300 ${
            isBedtime ? 'bg-amber-300' : 'bg-indigo-700'
          }`}
          style={{ width: `${progressPercent}%` }}
        />
      </div>

      {/* Main Interactive Book Stage */}
      <div
        className="flex-1 min-h-0 flex items-center justify-center px-3 sm:px-6 lg:px-10 py-4 sm:py-6 overflow-hidden relative perspective-book"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        {/* Left Floating Margin Turn Button (Desktop) */}
        <button
          type="button"
          onClick={goPrev}
          disabled={!canPrev}
          aria-label="Previous page"
          className={`hidden md:flex items-center justify-center w-12 h-12 rounded-full backdrop-blur-md border transition-all mr-4 shrink-0 cursor-pointer disabled:opacity-25 disabled:cursor-not-allowed ${
            isBedtime
              ? 'bg-white/10 border-white/20 text-indigo-100 hover:bg-white/20'
              : 'bg-white/60 border-white/80 text-stone-700 shadow-sm hover:bg-white/85'
          }`}
        >
          <ChevronLeft size={22} />
        </button>

        {/* Glassy Translucent Book Frame (no dark border) */}
        <div
          className={`relative w-full h-full max-h-[78vh] flex items-stretch ${
            isSpread ? 'max-w-[1180px]' : 'max-w-[600px]'
          }`}
        >
          <div
            className={`relative w-full h-full rounded-3xl p-2 sm:p-3 backdrop-blur-xl ${
              isBedtime
                ? 'bg-white/10 border border-white/20 shadow-[0_24px_60px_-15px_rgba(4,4,18,0.45)]'
                : 'bg-white/45 border border-white/75 shadow-[0_24px_60px_-15px_rgba(30,41,59,0.14)]'
            }`}
          >
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={`spread-${pageIndex}-${isSpread ? 'double' : 'single'}`}
                custom={direction}
                variants={turnVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{
                  duration: prefersReducedMotion ? 0.12 : 0.34,
                  ease: [0.22, 1, 0.36, 1],
                }}
                style={{ transformStyle: 'preserve-3d' }}
                className="relative w-full h-full rounded-2xl overflow-hidden flex"
              >
                {isSpread ? (
                  <div className="relative grid grid-cols-2 w-full h-full">
                    {/* Left Page */}
                    <div className="h-full min-h-0 overflow-hidden">
                      <BookPageSheet
                        page={currentLeftPage}
                        book={book}
                        isBedtime={isBedtime}
                        side="left"
                        isFirstTextPage={currentLeftPage.page_number === 2 || currentLeftPage.layout === 'text-only'}
                        onRestart={restartBook}
                        onExit={onClose}
                      />
                    </div>

                    {/* Right Page (or soft endpaper blank if odd page count) */}
                    <div className="h-full min-h-0 overflow-hidden">
                      {currentRightPage ? (
                        <BookPageSheet
                          page={currentRightPage}
                          book={book}
                          isBedtime={isBedtime}
                          side="right"
                          isFirstTextPage={currentRightPage.layout === 'text-only'}
                          onRestart={restartBook}
                          onExit={onClose}
                        />
                      ) : (
                        <div
                          className={`h-full w-full flex flex-col items-center justify-center p-10 text-center ${
                            isBedtime
                              ? 'storybook-paper-night text-indigo-300/70'
                              : 'storybook-paper text-stone-400'
                          }`}
                        >
                          <div className={`w-10 h-px mb-4 ${isBedtime ? 'bg-indigo-400/25' : 'bg-stone-300'}`} />
                          <p className="font-serif italic text-base">End of Book</p>
                          <div className={`w-10 h-px mt-4 ${isBedtime ? 'bg-indigo-400/25' : 'bg-stone-300'}`} />
                        </div>
                      )}
                    </div>

                    {/* Realistic Center Gutter Spine Shadow */}
                    <div
                      className={`absolute inset-y-0 left-1/2 -translate-x-1/2 w-16 pointer-events-none ${
                        isBedtime ? 'storybook-spread-gutter-night' : 'storybook-spread-gutter'
                      }`}
                      aria-hidden="true"
                    />
                  </div>
                ) : (
                  <div className="w-full h-full min-h-0 overflow-hidden">
                    <BookPageSheet
                      page={currentLeftPage}
                      book={book}
                      isBedtime={isBedtime}
                      side="single"
                      isFirstTextPage={currentLeftPage.page_number === 2 || currentLeftPage.layout === 'text-only'}
                      onRestart={restartBook}
                      onExit={onClose}
                    />
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Right Floating Margin Turn Button (Desktop) */}
        <button
          type="button"
          onClick={goNext}
          disabled={!canNext}
          aria-label="Next page"
          className={`hidden md:flex items-center justify-center w-12 h-12 rounded-full backdrop-blur-md border transition-all ml-4 shrink-0 cursor-pointer disabled:opacity-25 disabled:cursor-not-allowed ${
            isBedtime
              ? 'bg-white/10 border-white/20 text-indigo-100 hover:bg-white/20'
              : 'bg-white/60 border-white/80 text-stone-700 shadow-sm hover:bg-white/85'
          }`}
        >
          <ChevronRight size={22} />
        </button>
      </div>

      {/* Bottom Minimal Controls */}
      <footer
        className={`flex items-center justify-between gap-4 px-4 sm:px-8 py-3.5 border-t backdrop-blur-md shrink-0 ${
          isBedtime
            ? 'bg-white/5 border-white/10'
            : 'bg-white/55 border-white/60'
        }`}
      >
        <button
          type="button"
          onClick={goPrev}
          disabled={!canPrev}
          className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-semibold whitespace-nowrap transition-colors cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed ${
            isBedtime
              ? 'bg-white/10 hover:bg-white/15 text-indigo-100'
              : 'bg-white/70 hover:bg-white/95 border border-white/80 text-stone-800 shadow-xs'
          }`}
        >
          <ChevronLeft size={16} />
          Previous
        </button>

        <div className="flex flex-col items-center gap-1.5">
          {/* Interactive spread pips */}
          <div className="flex items-center gap-1.5" role="group" aria-label="Jump to page">
            {Array.from({ length: totalSpreads }).map((_, idx) => {
              const target = isSpread ? idx * 2 : idx;
              const active = idx === activeSpreadIdx;
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => {
                    setDirection(target >= pageIndex ? 1 : -1);
                    setPageIndex(target);
                  }}
                  aria-label={`Go to ${isSpread ? `spread ${idx + 1}` : `page ${idx + 1}`}`}
                  className={`h-2 rounded-full transition-all duration-200 cursor-pointer ${
                    active
                      ? isBedtime
                        ? 'w-7 bg-amber-300'
                        : 'w-7 bg-indigo-700'
                      : isBedtime
                        ? 'w-2 bg-indigo-400/30 hover:bg-indigo-400/60'
                        : 'w-2 bg-stone-400/50 hover:bg-stone-500'
                  }`}
                />
              );
            })}
          </div>
          <span className={`hidden sm:inline-flex items-center gap-1.5 text-[11px] ${isBedtime ? 'text-indigo-300/70' : 'text-stone-500'}`}>
            <Volume2 size={12} aria-hidden="true" />
            Audio narration &middot; Coming soon
          </span>
        </div>

        <button
          type="button"
          onClick={goNext}
          disabled={!canNext}
          className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-semibold whitespace-nowrap transition-colors cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed ${
            isBedtime
              ? 'bg-indigo-600 hover:bg-indigo-500 text-white'
              : 'bg-indigo-700 hover:bg-indigo-600 text-white'
          }`}
        >
          Next
          <ChevronRight size={16} />
        </button>
      </footer>
    </motion.div>
  );
};
