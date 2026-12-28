import React, { useMemo } from 'react';
import { Search, X, BookOpen, RotateCcw } from 'lucide-react';
import { Book, Child, Progress } from '../types';
import { CATEGORY_NAMES, AGE_GROUPS, getCategoryMeta } from '../data/categories';
import { StoryCard } from './StoryCard';
import { StoryArtwork } from './StoryArtwork';

interface StoryLibraryProps {
  books: Book[];
  progressMap: Map<number, Progress>;
  recentProgress: Progress[];
  selectedChild: Child;
  isBedtime: boolean;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  selectedCategory: string;
  onCategoryChange: (cat: string) => void;
  accessFilter: 'All' | 'free' | 'premium';
  onAccessFilterChange: (val: 'All' | 'free' | 'premium') => void;
  ageFilter: string;
  onAgeFilterChange: (val: string) => void;
  onSelectStory: (book: Book) => void;
  onReadNow: (book: Book, startPage?: number) => void;
  searchInputRef?: React.RefObject<HTMLInputElement | null>;
}

export const StoryLibrary: React.FC<StoryLibraryProps> = ({
  books,
  progressMap,
  recentProgress,
  selectedChild,
  isBedtime,
  searchQuery,
  onSearchChange,
  selectedCategory,
  onCategoryChange,
  accessFilter,
  onAccessFilterChange,
  ageFilter,
  onAgeFilterChange,
  onSelectStory,
  onReadNow,
  searchInputRef,
}) => {
  const categoryCounts = useMemo(() => {
    const counts = new Map<string, number>();
    for (const book of books) {
      counts.set(book.category, (counts.get(book.category) ?? 0) + 1);
    }
    return counts;
  }, [books]);

  const filteredBooks = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return books.filter((book) => {
      if (selectedCategory !== 'All' && book.category !== selectedCategory) return false;
      if (accessFilter !== 'All' && book.access_status !== accessFilter) return false;
      if (ageFilter !== 'All' && book.age_group !== ageFilter) return false;
      if (!q) return true;
      return (
        book.title.toLowerCase().includes(q) ||
        (book.subtitle && book.subtitle.toLowerCase().includes(q)) ||
        book.description.toLowerCase().includes(q) ||
        book.category.toLowerCase().includes(q) ||
        book.author.toLowerCase().includes(q)
      );
    });
  }, [books, searchQuery, selectedCategory, accessFilter, ageFilter]);

  const continueReadingItems = useMemo(() => {
    return recentProgress
      .filter((p) => !p.completed && p.last_page >= 1)
      .map((p) => {
        const book = books.find((b) => b.id === p.book_id);
        return book ? { progress: p, book } : null;
      })
      .filter((item): item is { progress: Progress; book: Book } => item !== null)
      .slice(0, 3);
  }, [recentProgress, books]);

  const recentlyReadItems = useMemo(() => {
    return recentProgress
      .filter((p) => Boolean(p.completed))
      .map((p) => {
        const book = books.find((b) => b.id === p.book_id);
        return book ? { progress: p, book } : null;
      })
      .filter((item): item is { progress: Progress; book: Book } => item !== null)
      .slice(0, 4);
  }, [recentProgress, books]);

  const hasActiveFilters =
    searchQuery.trim() !== '' ||
    selectedCategory !== 'All' ||
    accessFilter !== 'All' ||
    ageFilter !== 'All';

  const clearFilters = () => {
    onSearchChange('');
    onCategoryChange('All');
    onAccessFilterChange('All');
    onAgeFilterChange('All');
  };

  return (
    <div className="space-y-10">
      {/* Header */}
      <header
        className={`flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b pb-6 ${
          isBedtime ? 'border-indigo-800/60' : 'border-stone-200'
        }`}
      >
        <div className="max-w-2xl">
          <p
            className={`text-xs font-semibold uppercase tracking-[0.16em] mb-2 ${
              isBedtime ? 'text-indigo-300' : 'text-stone-500'
            }`}
          >
            Digital Reading Library
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight text-balance">
            Story Catalogue
          </h2>
          <p
            className={`mt-2 text-sm sm:text-base leading-relaxed ${
              isBedtime ? 'text-indigo-200/80' : 'text-stone-600'
            }`}
          >
            Original illustrated picture books organized across 8 storytelling categories, built for calm reading on desktop, tablet, and mobile.
          </p>
        </div>

        <div
          className={`flex items-center gap-4 text-sm tabular-nums ${
            isBedtime ? 'text-indigo-300' : 'text-stone-500'
          }`}
        >
          <span>{books.length} stories in catalogue</span>
          <span aria-hidden="true">&middot;</span>
          <span>Reading as {selectedChild.name}</span>
        </div>
      </header>

      {/* Continue Reading Shelf */}
      {continueReadingItems.length > 0 && !hasActiveFilters && (
        <section className="space-y-4">
          <h3 className="font-serif text-2xl font-bold">Continue Reading</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {continueReadingItems.map(({ book, progress }) => {
              const total = Math.max(1, book.page_count || 1);
              const pct = Math.min(100, Math.round((progress.last_page / total) * 100));
              return (
                <div
                  key={book.id}
                  className={`flex items-center gap-4 p-4 rounded-2xl border transition-colors ${
                    isBedtime
                      ? 'bg-indigo-900/35 border-indigo-800/60'
                      : 'bg-white border-stone-200 shadow-sm'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => onSelectStory(book)}
                    className="w-20 aspect-[3/4] rounded-lg overflow-hidden shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
                    aria-label={`Open details for ${book.title}`}
                  >
                    <StoryArtwork
                      src={book.cover_url}
                      title={book.title}
                      category={book.category}
                      className="w-full h-full"
                      fit="cover"
                      variant="cover"
                      isBedtime={isBedtime}
                    />
                  </button>
                  <div className="flex-1 min-w-0 space-y-2">
                    <p className={`text-xs truncate ${isBedtime ? 'text-indigo-300' : 'text-stone-500'}`}>
                      {book.category}
                    </p>
                    <h4 className="font-serif text-lg font-bold leading-snug line-clamp-1">
                      {book.title}
                    </h4>
                    <div className="space-y-1">
                      <div className={`flex justify-between text-xs tabular-nums ${isBedtime ? 'text-indigo-300' : 'text-stone-500'}`}>
                        <span>Page {progress.last_page} of {total}</span>
                        <span>{pct}%</span>
                      </div>
                      <div className={`h-1.5 w-full rounded-full overflow-hidden ${isBedtime ? 'bg-indigo-800' : 'bg-stone-200'}`}>
                        <div className="h-full bg-indigo-600 rounded-full" style={{ width: `${pct}%` }} />
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => onReadNow(book, progress.last_page)}
                      className={`inline-flex items-center gap-1.5 text-sm font-semibold hover:underline cursor-pointer ${
                        isBedtime ? 'text-amber-300' : 'text-indigo-700'
                      }`}
                    >
                      <BookOpen size={14} /> Resume Reading
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* Search & Combined Filters */}
      <section className="space-y-5" aria-label="Search and filter stories">
        <div className="flex flex-col lg:flex-row gap-4 items-stretch lg:items-center justify-between">
          {/* Search Input */}
          <div className="relative flex-1 max-w-lg w-full">
            <Search
              className={`absolute left-4 top-1/2 -translate-y-1/2 ${
                isBedtime ? 'text-indigo-300/70' : 'text-stone-400'
              }`}
              size={18}
              aria-hidden="true"
            />
            <input
              ref={searchInputRef}
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search titles, categories, or descriptions..."
              aria-label="Search stories"
              className={`w-full pl-11 pr-10 py-3 rounded-xl border text-sm outline-none transition-colors focus:ring-2 focus:ring-indigo-500 ${
                isBedtime
                  ? 'bg-indigo-900/35 border-indigo-800/70 text-indigo-50 placeholder:text-indigo-300/60'
                  : 'bg-white border-stone-200 text-stone-900 placeholder:text-stone-400 shadow-sm'
              }`}
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                className={`absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-md cursor-pointer ${
                  isBedtime ? 'text-indigo-300 hover:bg-white/10' : 'text-stone-400 hover:bg-stone-100'
                }`}
                aria-label="Clear search"
              >
                <X size={16} />
              </button>
            )}
          </div>

          {/* Secondary Filters: Access & Age Group */}
          <div className="flex flex-wrap items-center gap-3">
            {/* Access Segmented Control */}
            <div
              className={`inline-flex items-center p-1 rounded-xl border ${
                isBedtime
                  ? 'bg-indigo-950/60 border-indigo-800/70'
                  : 'bg-stone-100 border-stone-200'
              }`}
              role="group"
              aria-label="Filter by access level"
            >
              {(['All', 'free', 'premium'] as const).map((level) => {
                const active = accessFilter === level;
                const label = level === 'All' ? 'All' : level === 'free' ? 'Free' : 'Premium';
                return (
                  <button
                    key={level}
                    type="button"
                    onClick={() => onAccessFilterChange(level)}
                    className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                      active
                        ? isBedtime
                          ? 'bg-indigo-600 text-white'
                          : 'bg-white text-stone-900 shadow-sm'
                        : isBedtime
                          ? 'text-indigo-300 hover:text-white'
                          : 'text-stone-600 hover:text-stone-900'
                    }`}
                  >
                    {label}
                  </button>
                );
              })}
            </div>

            {/* Age Group Select */}
            <select
              value={ageFilter}
              onChange={(e) => onAgeFilterChange(e.target.value)}
              aria-label="Filter by age group"
              className={`px-3.5 py-2.5 rounded-xl border text-xs font-semibold outline-none cursor-pointer focus:ring-2 focus:ring-indigo-500 ${
                isBedtime
                  ? 'bg-indigo-900/40 border-indigo-800/70 text-indigo-100'
                  : 'bg-white border-stone-200 text-stone-700 shadow-sm'
              }`}
            >
              <option value="All">All Ages</option>
              {AGE_GROUPS.map((group) => (
                <option key={group} value={group}>
                  Ages {group}
                </option>
              ))}
            </select>

            {hasActiveFilters && (
              <button
                type="button"
                onClick={clearFilters}
                className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-xl whitespace-nowrap cursor-pointer ${
                  isBedtime
                    ? 'text-amber-300 hover:bg-white/5'
                    : 'text-indigo-700 hover:bg-indigo-50'
                }`}
              >
                <RotateCcw size={13} /> Clear filters
              </button>
            )}
          </div>
        </div>

        {/* Category Filter Tabs (All + 8 canonical categories) */}
        <div
          className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar"
          role="tablist"
          aria-label="Story categories"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedCategory === 'All'}
            onClick={() => onCategoryChange('All')}
            className={`px-4 py-2.5 rounded-xl text-sm font-semibold whitespace-nowrap shrink-0 border transition-colors cursor-pointer ${
              selectedCategory === 'All'
                ? 'bg-indigo-700 text-white border-indigo-700'
                : isBedtime
                  ? 'bg-indigo-900/30 border-indigo-800/60 text-indigo-200 hover:bg-indigo-800/60'
                  : 'bg-white border-stone-200 text-stone-700 hover:bg-stone-100'
            }`}
          >
            All Categories
            <span className="ml-2 opacity-70 tabular-nums text-xs">{books.length}</span>
          </button>

          {CATEGORY_NAMES.map((cat) => {
            const active = selectedCategory === cat;
            const count = categoryCounts.get(cat) ?? 0;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => onCategoryChange(cat)}
                className={`px-4 py-2.5 rounded-xl text-sm font-semibold whitespace-nowrap shrink-0 border transition-colors cursor-pointer ${
                  active
                    ? 'bg-indigo-700 text-white border-indigo-700'
                    : isBedtime
                      ? 'bg-indigo-900/30 border-indigo-800/60 text-indigo-200 hover:bg-indigo-800/60'
                      : 'bg-white border-stone-200 text-stone-700 hover:bg-stone-100'
                }`}
              >
                {cat}
                <span className="ml-2 opacity-65 tabular-nums text-xs">{count}</span>
              </button>
            );
          })}
        </div>

        {/* Category Context Description */}
        {selectedCategory !== 'All' && (
          <p className={`text-sm ${isBedtime ? 'text-indigo-200/80' : 'text-stone-600'}`}>
            {getCategoryMeta(selectedCategory).description}
          </p>
        )}
      </section>

      {/* Results Count + Grid */}
      <section className="space-y-5">
        <div className="flex items-center justify-between gap-4">
          <h3 className="font-serif text-xl sm:text-2xl font-bold">
            {selectedCategory === 'All' ? 'All Stories' : selectedCategory}
          </h3>
          <span className={`text-xs font-medium tabular-nums ${isBedtime ? 'text-indigo-300' : 'text-stone-500'}`}>
            Showing {filteredBooks.length} of {books.length}
          </span>
        </div>

        {filteredBooks.length === 0 ? (
          <div
            className={`rounded-2xl border py-16 px-6 text-center space-y-4 ${
              isBedtime
                ? 'bg-indigo-900/25 border-indigo-800/60'
                : 'bg-white border-stone-200'
            }`}
          >
            <BookOpen size={36} className="mx-auto opacity-35" />
            <div className="space-y-1">
              <p className="font-serif text-xl font-bold">No matching stories found</p>
              <p className={`text-sm ${isBedtime ? 'text-indigo-300' : 'text-stone-500'}`}>
                Try adjusting your search query, category, age group, or access filter.
              </p>
            </div>
            <button
              type="button"
              onClick={clearFilters}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-700 hover:bg-indigo-600 text-white text-sm font-semibold cursor-pointer transition-colors"
            >
              Reset all filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredBooks.map((book) => (
              <StoryCard
                key={book.id}
                book={book}
                isBedtime={isBedtime}
                progress={progressMap.get(book.id)}
                onSelect={onSelectStory}
                onReadNow={onReadNow}
              />
            ))}
          </div>
        )}
      </section>

      {/* Recently Read (Completed) Shelf */}
      {recentlyReadItems.length > 0 && !hasActiveFilters && (
        <section className={`space-y-4 pt-6 border-t ${isBedtime ? 'border-indigo-800/60' : 'border-stone-200'}`}>
          <h3 className="font-serif text-2xl font-bold">Recently Finished</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {recentlyReadItems.map(({ book, progress }) => (
              <StoryCard
                key={book.id}
                book={book}
                isBedtime={isBedtime}
                progress={progress}
                onSelect={onSelectStory}
                onReadNow={onReadNow}
              />
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
