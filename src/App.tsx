import React, { useState, useEffect, useMemo, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Moon,
  Sun,
  BookOpen,
  User,
  Search,
  LogOut,
  Sparkles,
  Home,
  X,
} from 'lucide-react';
import { AppView, Book, Child, Progress } from './types';
import { CATEGORY_NAMES, STORY_CATEGORIES } from './data/categories';
import { StoryArtwork, ChildAvatar } from './components/StoryArtwork';
import { StoryCard } from './components/StoryCard';
import { StoryLibrary } from './components/StoryLibrary';
import { StoryDetails } from './components/StoryDetails';
import { FlipbookReader } from './components/FlipbookReader';
import { ProfilesView } from './components/ProfilesView';
import { ActivitiesView } from './components/ActivitiesView';
import heroBackdropImg from './assets/images/hero_petals_storytime_1798456218538.jpg';
import {
  STATIC_FALLBACK_BOOKS,
  getStaticChildren,
  addStaticChild,
  getStaticProgress,
  saveStaticProgress,
} from './data/staticFallback';

// --- Preserved Brand & Landing Components ---

const Logo = ({
  isBedtime,
  size = 'md',
  forceWhite = false,
}: {
  isBedtime: boolean;
  size?: 'md' | 'lg';
  forceWhite?: boolean;
}) => {
  const [logoFailed, setLogoFailed] = useState(false);

  return (
    <div className="flex items-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.92 }}
        animate={{ opacity: 1, scale: 1 }}
        className={`relative overflow-hidden transition-all duration-300 ${
          forceWhite
            ? 'rounded-3xl bg-[#FFFDF9]/95 px-4 py-2.5 shadow-[0_14px_35px_rgba(0,0,0,0.22)] border border-white/80'
            : isBedtime
              ? 'rounded-2xl bg-white/95 p-2 shadow-md'
              : ''
        }`}
      >
        {logoFailed ? (
          <div className="flex items-center gap-2 px-2 py-1 text-stone-800">
            <Sparkles size={22} className="text-amber-600 shrink-0" />
            <div className="leading-tight">
              <span className="block font-serif text-lg font-bold tracking-tight">PETALS</span>
              <span className="block text-[9px] font-semibold uppercase tracking-[0.18em] text-stone-500">
                Creative Studio
              </span>
            </div>
          </div>
        ) : (
          <img
            src="https://www.dropbox.com/scl/fi/usu5dze8fiktjjdnpxm0g/PETALS-CREATIVE-STUDIO-LOGO.png?rlkey=6gmfrdkeeernlx58edausnbah&st=4xbvuh5b&raw=1"
            alt="PETALS Little Tales — PETALS Creative Studio"
            onError={() => setLogoFailed(true)}
            className={`${
              forceWhite
                ? 'h-16 sm:h-20 md:h-24'
                : size === 'lg'
                  ? 'h-32 md:h-48'
                  : 'h-20 md:h-32'
            } w-auto object-contain transition-transform hover:scale-105 duration-300`}
            referrerPolicy="no-referrer"
          />
        )}
      </motion.div>
    </div>
  );
};

const Sidebar = ({
  isBedtime,
  activeView,
  onNavigate,
  onFocusSearch,
}: {
  isBedtime: boolean;
  activeView: AppView;
  onNavigate: (view: AppView) => void;
  onFocusSearch: () => void;
}) => {
  const menuItems: Array<{
    id: AppView | 'search';
    icon: React.ReactNode;
    label: string;
    soon?: boolean;
  }> = [
    { id: 'home', icon: <Home size={22} />, label: 'Home' },
    { id: 'library', icon: <BookOpen size={22} />, label: 'Library' },
    { id: 'activities', icon: <Sparkles size={22} />, label: 'Activities', soon: true },
    { id: 'profiles', icon: <User size={22} />, label: 'Profiles' },
    { id: 'search', icon: <Search size={22} />, label: 'Search' },
  ];

  return (
    <>
      {/* Desktop Left Sidebar (preserved w-48 and prominent Logo) */}
      <aside
        className={`hidden md:flex fixed left-0 top-0 bottom-0 w-48 flex-col items-center py-8 z-40 transition-colors duration-500 ${
          isBedtime
            ? 'bg-black border-r border-white/10'
            : 'bg-white border-r border-stone-200 shadow-lg'
        }`}
        aria-label="Primary navigation"
      >
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="mb-10 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 rounded-xl"
          aria-label="Go to PETALS Little Tales home"
        >
          <Logo isBedtime={isBedtime} size="md" />
        </button>

        <nav className="flex-1 flex flex-col gap-3 w-full px-4">
          {menuItems.map((item) => {
            const isActive = item.id !== 'search' && activeView === item.id;
            return (
              <motion.button
                key={item.id}
                type="button"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={() =>
                  item.id === 'search' ? onFocusSearch() : onNavigate(item.id)
                }
                aria-current={isActive ? 'page' : undefined}
                className={`w-full px-4 py-3.5 rounded-2xl flex flex-col items-center gap-1.5 transition-colors cursor-pointer ${
                  isActive
                    ? isBedtime
                      ? 'bg-indigo-600/35 text-amber-300 border border-indigo-400/30'
                      : 'bg-indigo-50 text-indigo-700 border border-indigo-200/70'
                    : isBedtime
                      ? 'text-indigo-200/80 hover:bg-white/10 border border-transparent'
                      : 'text-stone-600 hover:bg-stone-100 hover:text-stone-900 border border-transparent'
                }`}
              >
                {item.icon}
                <span className="text-[11px] font-bold uppercase tracking-wider whitespace-nowrap">
                  {item.label}
                </span>
                {item.soon && (
                  <span className={`text-[9px] font-medium ${isBedtime ? 'text-indigo-300/70' : 'text-stone-400'}`}>
                    Soon
                  </span>
                )}
              </motion.button>
            );
          })}
        </nav>
      </aside>

      {/* Mobile Compact Bottom Navigation */}
      <nav
        className={`md:hidden fixed bottom-0 inset-x-0 z-40 flex items-center justify-around px-2 py-2 border-t ${
          isBedtime
            ? 'bg-black/95 border-white/10 text-indigo-200'
            : 'bg-white/95 border-stone-200 text-stone-600 shadow-lg'
        }`}
        aria-label="Mobile navigation"
      >
        {menuItems.slice(0, 4).map((item) => {
          const isActive = item.id !== 'search' && activeView === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() =>
                item.id === 'search' ? onFocusSearch() : onNavigate(item.id)
              }
              className={`flex flex-col items-center gap-1 px-3 py-1.5 rounded-xl min-w-[60px] cursor-pointer ${
                isActive
                  ? isBedtime
                    ? 'text-amber-300'
                    : 'text-indigo-700 font-semibold'
                  : ''
              }`}
            >
              {item.icon}
              <span className="text-[10px] font-semibold whitespace-nowrap">{item.label}</span>
            </button>
          );
        })}
      </nav>
    </>
  );
};

const Navbar = ({
  child,
  isBedtime,
  setIsBedtime,
  onLogout,
  onOpenLibrary,
  onOpenActivities,
  onOpenProfiles,
}: {
  child: Child | null;
  isBedtime: boolean;
  setIsBedtime: (v: boolean) => void;
  onLogout: () => void;
  onOpenLibrary: () => void;
  onOpenActivities: () => void;
  onOpenProfiles: () => void;
}) => (
  <nav
    className={`flex items-center justify-between px-5 sm:px-8 lg:px-12 py-5 sm:py-6 transition-all duration-500 ${
      child
        ? isBedtime
          ? 'bg-black text-white md:ml-48'
          : 'bg-white text-slate-800 shadow-sm md:ml-48'
        : 'bg-transparent text-white absolute top-0 left-0 right-0 z-50'
    }`}
  >
    {!child && <Logo isBedtime={isBedtime} forceWhite={!child} />}
    {child && (
      <div className="md:hidden font-serif font-bold text-lg tracking-tight truncate">
        PETALS Little Tales
      </div>
    )}
    {child && <div className="hidden md:block" />}

    <div className="flex items-center gap-6 sm:gap-10">
      {!child && (
        <div className="hidden xl:flex items-center gap-8 font-bold text-lg">
          <a href="#profiles" className="hover:opacity-80 transition-opacity whitespace-nowrap">
            Profiles
          </a>
          <button
            type="button"
            onClick={onOpenLibrary}
            className="hover:opacity-80 transition-opacity cursor-pointer whitespace-nowrap"
          >
            Library
          </button>
          <button
            type="button"
            onClick={onOpenActivities}
            className="hover:opacity-80 transition-opacity cursor-pointer whitespace-nowrap"
          >
            Activities
          </button>
          <a href="#profiles" className="hover:opacity-80 transition-opacity whitespace-nowrap">
            About
          </a>
        </div>
      )}

      <div className="flex items-center gap-4 sm:gap-6">
        {!child ? (
          <div className="flex items-center gap-4 sm:gap-6">
            <a
              href="#profiles"
              className="font-bold text-base sm:text-lg hover:opacity-80 transition-opacity whitespace-nowrap"
            >
              Sign In
            </a>
            <a
              href="#profiles"
              className="bg-white text-[#1e73be] px-6 sm:px-8 py-2.5 sm:py-3 rounded-full font-bold text-sm sm:text-lg shadow-lg hover:bg-slate-50 transition-colors whitespace-nowrap"
            >
              Start Reading
            </a>
          </div>
        ) : (
          <div className="flex items-center gap-3 sm:gap-4">
            <button
              type="button"
              onClick={() => setIsBedtime(!isBedtime)}
              aria-label={isBedtime ? 'Switch to day mode' : 'Switch to bedtime mode'}
              title={isBedtime ? 'Switch to Day mode' : 'Switch to Bedtime mode'}
              className={`p-2.5 rounded-full transition-colors cursor-pointer ${
                isBedtime
                  ? 'bg-indigo-800 text-yellow-300 hover:bg-indigo-700'
                  : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
              }`}
            >
              {isBedtime ? <Moon size={19} /> : <Sun size={19} />}
            </button>
            <div
              className={`flex items-center gap-3 pl-3 sm:pl-4 border-l ${
                isBedtime ? 'border-white/15' : 'border-stone-200'
              }`}
            >
              <button
                type="button"
                onClick={onOpenProfiles}
                className="flex items-center gap-3 text-left cursor-pointer hover:opacity-85 transition-opacity"
                aria-label="Manage child profiles"
              >
                <div className="text-right hidden sm:block">
                  <p className="text-sm font-semibold leading-tight">{child.name}</p>
                  <p className="text-xs opacity-65">Ages {child.age_group}</p>
                </div>
                <ChildAvatar
                  name={child.name}
                  avatar={child.avatar}
                  sizeClass="w-10 h-10 ring-2 ring-indigo-500 ring-offset-2 ring-offset-transparent"
                />
              </button>
              <button
                type="button"
                onClick={onLogout}
                aria-label="Switch reader profile"
                title="Switch profile"
                className="p-2 opacity-60 hover:opacity-100 hover:text-rose-500 transition-all cursor-pointer"
              >
                <LogOut size={18} />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  </nav>
);

const Hero = ({
  onStartTrial,
  onBrowseSample,
}: {
  onStartTrial: () => void;
  onBrowseSample: () => void;
}) => (
  <section className="relative min-h-[95vh] flex items-center pt-40 pb-48 px-6 sm:px-12 overflow-hidden bg-indigo-950">
    {/* Locally Bundled Hero Artwork (works across static & full-stack hosting) */}
    <div className="absolute inset-0 z-0">
      <img
        src={heroBackdropImg}
        alt="PETALS Little Tales storytime illustration"
        className="w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-slate-950/75 via-slate-950/50 to-slate-950/35" />
    </div>

    <div className="max-w-7xl mx-auto w-full grid lg:grid-cols-2 gap-16 lg:gap-20 items-center relative z-10">
      <div className="text-white space-y-10">
        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold leading-[1.08] tracking-tight text-balance">
          For Those Who Believe In the Magic of Storytime
        </h1>
        <p className="text-lg sm:text-xl lg:text-2xl leading-relaxed opacity-95 max-w-2xl font-medium">
          We know the best parts of childhood don&rsquo;t need reinventing—just reimagining. Gently narrated and beautifully animated, our stories help kids feel calm, connected, and cherished—while giving parents a trusted space to nurture meaningful moments together.
        </p>

        <div className="space-y-6 pt-2">
          <div className="space-y-3">
            <p className="text-base font-bold opacity-90">Explore the Digital Storybook Library</p>
            <button
              type="button"
              onClick={onStartTrial}
              className="bg-[#ff5a5f] hover:bg-[#ff444a] text-white px-10 sm:px-12 py-5 rounded-full font-bold text-xl sm:text-2xl shadow-2xl transition-all transform hover:scale-105 active:scale-95 cursor-pointer"
            >
              Open Story Library
            </button>
          </div>

          <div>
            <button
              type="button"
              onClick={onBrowseSample}
              className="bg-white hover:bg-slate-50 text-[#1e73be] px-10 sm:px-12 py-5 rounded-full font-bold text-xl sm:text-2xl shadow-2xl transition-all transform hover:scale-105 active:scale-95 cursor-pointer"
            >
              Show me a free sample
            </button>
          </div>
        </div>
      </div>

      <div className="relative flex justify-center lg:justify-end">
        <div className="bg-black p-5 sm:p-8 rounded-[2.5rem] sm:rounded-[3.5rem] shadow-[0_50px_100px_-20px_rgba(0,0,0,0.6)] w-full max-w-2xl border-4 sm:border-8 border-black">
          <div className="aspect-video rounded-2xl sm:rounded-3xl overflow-hidden bg-slate-900">
            <iframe
              width="100%"
              height="100%"
              src="https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=0&controls=1&rel=0"
              title="PETALS Little Tales Intro"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        </div>
      </div>
    </div>

    {/* Bottom Wave Shape */}
    <div
      className="absolute bottom-0 left-0 right-0 h-32 sm:h-40 bg-slate-50 dark:bg-indigo-950"
      style={{ clipPath: 'ellipse(100% 100% at 50% 100%)' }}
    />
  </section>
);

// --- Main App Component ---

export default function App() {
  const [isBedtime, setIsBedtime] = useState(false);
  const [selectedChild, setSelectedChild] = useState<Child | null>(null);
  const [children, setChildren] = useState<Child[]>([]);
  const [books, setBooks] = useState<Book[]>([]);
  const [progressList, setProgressList] = useState<Progress[]>([]);

  // Navigation & overlay state
  const [activeView, setActiveView] = useState<AppView>('home');
  const [selectedStory, setSelectedStory] = useState<Book | null>(null);
  const [activeBook, setActiveBook] = useState<{ book: Book; startPage: number } | null>(null);
  const [loading, setLoading] = useState(true);
  const [loadingError, setLoadingError] = useState<string | null>(null);

  // Shared Library & Home search/filter state
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [accessFilter, setAccessFilter] = useState<'All' | 'free' | 'premium'>('All');
  const [ageFilter, setAgeFilter] = useState<string>('All');

  const librarySearchRef = useRef<HTMLInputElement | null>(null);
  const isStaticModeRef = useRef<boolean>(false);

  // Keep Tailwind v4 dark variant synced with Bedtime Mode
  useEffect(() => {
    document.documentElement.classList.toggle('dark', isBedtime);
  }, [isBedtime]);

  // Initial load: try live backend API first, cleanly fall back to bundled catalogue on static hosts (e.g. Netlify)
  useEffect(() => {
    const fetchData = async () => {
      try {
        const [booksRes, childrenRes] = await Promise.all([
          fetch('/api/books'),
          fetch('/api/children/1'),
        ]);

        const booksIsJson = booksRes.headers.get('content-type')?.includes('application/json');
        const childrenIsJson = childrenRes.headers.get('content-type')?.includes('application/json');

        if (!booksRes.ok || !childrenRes.ok || !booksIsJson || !childrenIsJson) {
          throw new Error('Static hosting mode');
        }

        const booksData = (await booksRes.json()) as Book[];
        const childrenData = (await childrenRes.json()) as Child[];

        isStaticModeRef.current = false;
        setBooks(booksData);
        setChildren(childrenData);

        if (childrenData.length > 0) {
          setSelectedChild(childrenData[0]);
        } else {
          const fallbackChild: Child = {
            id: 1,
            parent_id: 1,
            name: 'Leo',
            avatar: '',
            age_group: '3-5',
          };
          setChildren([fallbackChild]);
          setSelectedChild(fallbackChild);
        }
      } catch {
        // Gracefully use the bundled 10-book illustrated catalogue + localStorage profiles
        isStaticModeRef.current = true;
        const staticChildren = getStaticChildren();
        setBooks(STATIC_FALLBACK_BOOKS);
        setChildren(staticChildren);
        setSelectedChild(staticChildren[0] ?? null);
        setLoadingError(null);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  // Load saved reading progress whenever selected child changes
  const fetchProgress = useCallback(async (childId: number) => {
    if (isStaticModeRef.current) {
      setProgressList(getStaticProgress(childId));
      return;
    }
    try {
      const res = await fetch(`/api/progress/${childId}`);
      const isJson = res.headers.get('content-type')?.includes('application/json');
      if (res.ok && isJson) {
        const data = (await res.json()) as Progress[];
        setProgressList(data);
        return;
      }
      setProgressList(getStaticProgress(childId));
    } catch {
      setProgressList(getStaticProgress(childId));
    }
  }, []);

  useEffect(() => {
    if (selectedChild) {
      fetchProgress(selectedChild.id);
    } else {
      setProgressList([]);
    }
  }, [selectedChild, fetchProgress]);

  const progressMap = useMemo(() => {
    const map = new Map<number, Progress>();
    for (const p of progressList) {
      map.set(p.book_id, p);
    }
    return map;
  }, [progressList]);

  // Save reading progress for the active child profile
  const handleSaveProgress = useCallback(
    async (bookId: number, lastPage: number, completed: boolean) => {
      if (!selectedChild) return;

      // Optimistically update local progress state
      setProgressList((prev) => {
        const existingIdx = prev.findIndex((p) => p.book_id === bookId);
        const now = new Date().toISOString();
        const nextEntry: Progress = {
          id: existingIdx >= 0 ? prev[existingIdx].id : Date.now(),
          child_id: selectedChild.id,
          book_id: bookId,
          last_page: lastPage,
          completed,
          updated_at: now,
        };
        const rest = prev.filter((p) => p.book_id !== bookId);
        return [nextEntry, ...rest];
      });

      if (isStaticModeRef.current) {
        saveStaticProgress(selectedChild.id, bookId, lastPage, completed);
        return;
      }

      try {
        const res = await fetch('/api/progress', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            childId: selectedChild.id,
            bookId,
            lastPage,
            completed,
          }),
        });
        if (!res.ok) {
          saveStaticProgress(selectedChild.id, bookId, lastPage, completed);
        }
      } catch {
        saveStaticProgress(selectedChild.id, bookId, lastPage, completed);
      }
    },
    [selectedChild]
  );

  // Open Story Details view (fetches full record or resolves locally in static mode)
  const openStoryDetails = useCallback(
    async (book: Book) => {
      setSelectedStory(book);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      if (isStaticModeRef.current || (book.pages && book.pages.length > 0)) {
        return;
      }
      try {
        const res = await fetch(`/api/books/${book.id}`);
        const isJson = res.headers.get('content-type')?.includes('application/json');
        if (res.ok && isJson) {
          const fullBook = (await res.json()) as Book;
          setSelectedStory(fullBook);
        }
      } catch {
        const staticMatch = STATIC_FALLBACK_BOOKS.find(
          (b) => b.id === book.id || b.story_id === book.story_id
        );
        if (staticMatch) setSelectedStory(staticMatch);
      }
    },
    []
  );

  // Open Flipbook Reader directly at page 1 or saved page
  const openFlipbook = useCallback(
    async (bookOrId: Book | number, startPage = 1) => {
      const id = typeof bookOrId === 'number' ? bookOrId : bookOrId.id;
      const localMatch =
        (typeof bookOrId !== 'number' && bookOrId.pages && bookOrId.pages.length > 0
          ? bookOrId
          : undefined) ||
        books.find((b) => b.id === id && b.pages && b.pages.length > 0) ||
        STATIC_FALLBACK_BOOKS.find((b) => b.id === id);

      if (isStaticModeRef.current && localMatch) {
        setActiveBook({ book: localMatch, startPage });
        return;
      }

      try {
        const res = await fetch(`/api/books/${id}`);
        const isJson = res.headers.get('content-type')?.includes('application/json');
        if (!res.ok || !isJson) throw new Error('Story not found');
        const fullBook = (await res.json()) as Book;
        setActiveBook({ book: fullBook, startPage });
      } catch {
        if (localMatch) {
          setActiveBook({ book: localMatch, startPage });
        } else if (typeof bookOrId !== 'number') {
          setActiveBook({ book: bookOrId, startPage });
        }
      }
    },
    [books]
  );

  const handleNavigate = (view: AppView) => {
    setSelectedStory(null);
    setActiveView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleFocusSearch = () => {
    setSelectedStory(null);
    setActiveView('library');
    setTimeout(() => {
      librarySearchRef.current?.focus();
    }, 80);
  };

  const handleCreateChild = async (name: string, ageGroup: string) => {
    if (isStaticModeRef.current) {
      const created = addStaticChild(name, ageGroup);
      setChildren((prev) => [...prev, created]);
      setSelectedChild(created);
      return;
    }
    try {
      const res = await fetch('/api/children', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ parent_id: 1, name, age_group: ageGroup, avatar: '' }),
      });
      const isJson = res.headers.get('content-type')?.includes('application/json');
      if (!res.ok || !isJson) throw new Error('Fallback to local profile');
      const created = (await res.json()) as Child;
      setChildren((prev) => [...prev, created]);
      setSelectedChild(created);
    } catch {
      const created = addStaticChild(name, ageGroup);
      setChildren((prev) => [...prev, created]);
      setSelectedChild(created);
    }
  };

  const ensureChildAndNavigate = (targetView: AppView) => {
    if (!selectedChild && children.length > 0) {
      setSelectedChild(children[0]);
    }
    handleNavigate(targetView);
  };

  const handleOpenSampleFromHero = () => {
    const freeSample = books.find((b) => b.access_status === 'free') || books[0];
    if (!selectedChild && children.length > 0) {
      setSelectedChild(children[0]);
    }
    if (freeSample) {
      openFlipbook(freeSample, 1);
    }
  };

  // Featured story (preserves "The Moon's Secret Party" spotlight)
  const featuredBook = useMemo(() => {
    return books.find((b) => b.featured) || books[0] || null;
  }, [books]);

  // Combined search + category filter for Home Dashboard
  const homeFilteredBooks = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return books.filter((b) => {
      if (selectedCategory !== 'All' && b.category !== selectedCategory) return false;
      if (!q) return true;
      return (
        b.title.toLowerCase().includes(q) ||
        b.category.toLowerCase().includes(q) ||
        b.description.toLowerCase().includes(q)
      );
    });
  }, [books, searchQuery, selectedCategory]);

  // Recommended books prioritize selected child's age group
  const recommendedBooks = useMemo(() => {
    if (!selectedChild) return homeFilteredBooks;
    const childAge = selectedChild.age_group;
    return [...homeFilteredBooks].sort((a, b) => {
      const aMatch = a.age_group === childAge ? 1 : 0;
      const bMatch = b.age_group === childAge ? 1 : 0;
      return bMatch - aMatch;
    });
  }, [homeFilteredBooks, selectedChild]);

  // Continue Reading shelf on Home
  const continueReading = useMemo(() => {
    return progressList
      .filter((p) => !p.completed && p.last_page >= 1)
      .map((p) => {
        const book = books.find((b) => b.id === p.book_id);
        return book ? { progress: p, book } : null;
      })
      .filter((item): item is { progress: Progress; book: Book } => item !== null)
      .slice(0, 3);
  }, [progressList, books]);

  // Popular Stories section (prioritizes popular original stories)
  const popularBooks = useMemo(() => {
    const flagged = books.filter((b) => Boolean(b.is_popular));
    return (flagged.length > 0 ? flagged : books).slice(0, 4);
  }, [books]);

  // Recently Added section (newest stories first from the 10-book collection)
  const recentlyAddedBooks = useMemo(() => {
    const original = books.filter((b) => b.story_id.startsWith('MMS-1'));
    const source = original.length > 0 ? original : books;
    return [...source].sort((a, b) => b.id - a.id).slice(0, 4);
  }, [books]);

  // Live category counts for Explore Story Categories cards
  const categoryCountMap = useMemo(() => {
    const counts = new Map<string, number>();
    for (const b of books) {
      counts.set(b.category, (counts.get(b.category) ?? 0) + 1);
    }
    return counts;
  }, [books]);

  // Related stories for Story Details view
  const relatedBooks = useMemo(() => {
    if (!selectedStory) return [];
    const sameCat = books.filter(
      (b) => b.id !== selectedStory.id && b.category === selectedStory.category
    );
    const others = books.filter(
      (b) => b.id !== selectedStory.id && b.category !== selectedStory.category
    );
    return [...sameCat, ...others].slice(0, 4);
  }, [books, selectedStory]);

  if (loading) {
    return (
      <div className="h-screen w-full flex flex-col items-center justify-center gap-4 bg-slate-50">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1.6, repeat: Infinity, ease: 'linear' }}
          className="w-11 h-11 border-4 border-indigo-600 border-t-transparent rounded-full"
        />
        <p className="text-sm font-medium text-stone-500">Loading PETALS Little Tales...</p>
      </div>
    );
  }

  return (
    <div
      className={`min-h-screen transition-colors duration-500 ${
        isBedtime ? 'bg-indigo-950 text-indigo-50' : 'bg-slate-50 text-slate-900'
      }`}
    >
      {selectedChild && (
        <Sidebar
          isBedtime={isBedtime}
          activeView={selectedStory ? 'library' : activeView}
          onNavigate={handleNavigate}
          onFocusSearch={handleFocusSearch}
        />
      )}

      <Navbar
        child={selectedChild}
        isBedtime={isBedtime}
        setIsBedtime={setIsBedtime}
        onLogout={() => {
          setSelectedStory(null);
          setActiveView('home');
          setSelectedChild(null);
        }}
        onOpenLibrary={() => ensureChildAndNavigate('library')}
        onOpenActivities={() => ensureChildAndNavigate('activities')}
        onOpenProfiles={() => ensureChildAndNavigate('profiles')}
      />

      <main
        className={
          !selectedChild
            ? ''
            : 'md:ml-48 max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 pt-8 pb-24 md:pb-12'
        }
      >
        {loadingError && (
          <div className="mb-6 rounded-xl border border-rose-300 bg-rose-50 text-rose-900 px-5 py-3 text-sm">
            {loadingError}
          </div>
        )}

        <AnimatePresence mode="wait">
          {!selectedChild ? (
            <motion.div
              key="landing-page"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col"
            >
              <Hero
                onStartTrial={() => ensureChildAndNavigate('library')}
                onBrowseSample={handleOpenSampleFromHero}
              />

              <section
                id="profiles"
                className="max-w-7xl mx-auto w-full px-6 sm:px-8 py-20 flex flex-col items-center"
              >
                <h2 className="font-serif text-3xl sm:text-4xl font-bold mb-14 text-center">
                  Who&rsquo;s reading today?
                </h2>
                <div className="flex flex-wrap justify-center gap-10 sm:gap-12">
                  {children.map((c) => (
                    <motion.button
                      key={c.id}
                      type="button"
                      whileHover={{ scale: 1.07, y: -6 }}
                      whileTap={{ scale: 0.96 }}
                      onClick={() => {
                        setSelectedChild(c);
                        setActiveView('home');
                      }}
                      className="flex flex-col items-center gap-4 group cursor-pointer"
                    >
                      <div className="w-36 h-36 sm:w-40 sm:h-40 rounded-full border-4 border-indigo-500 p-1.5 bg-white overflow-hidden shadow-xl transition-colors group-hover:border-indigo-400">
                        <ChildAvatar
                          name={c.name}
                          avatar={c.avatar}
                          sizeClass="w-full h-full"
                          textClass="text-5xl"
                        />
                      </div>
                      <div className="text-center">
                        <span className="block text-xl sm:text-2xl font-bold">{c.name}</span>
                        <span className="block text-xs opacity-65 mt-0.5">Ages {c.age_group}</span>
                      </div>
                    </motion.button>
                  ))}
                  <button
                    type="button"
                    onClick={() => ensureChildAndNavigate('profiles')}
                    className="flex flex-col items-center gap-4 group cursor-pointer"
                  >
                    <div className="w-36 h-36 sm:w-40 sm:h-40 rounded-full border-4 border-dashed border-stone-300 flex items-center justify-center group-hover:border-indigo-400 transition-colors bg-white shadow-lg">
                      <User size={52} className="text-stone-300 group-hover:text-indigo-500 transition-colors" />
                    </div>
                    <span className="text-xl sm:text-2xl font-bold text-stone-400 group-hover:text-indigo-500 transition-colors">
                      Add Profile
                    </span>
                  </button>
                </div>
              </section>
            </motion.div>
          ) : selectedStory ? (
            <motion.div
              key={`details-${selectedStory.id}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <StoryDetails
                book={selectedStory}
                progress={progressMap.get(selectedStory.id)}
                relatedBooks={relatedBooks}
                progressMap={progressMap}
                isBedtime={isBedtime}
                onBack={() => setSelectedStory(null)}
                onStartReading={(b, startPage) => openFlipbook(b, startPage)}
                onSelectStory={openStoryDetails}
              />
            </motion.div>
          ) : activeView === 'library' ? (
            <motion.div
              key="library-view"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <StoryLibrary
                books={books}
                progressMap={progressMap}
                recentProgress={progressList}
                selectedChild={selectedChild}
                isBedtime={isBedtime}
                searchQuery={searchQuery}
                onSearchChange={setSearchQuery}
                selectedCategory={selectedCategory}
                onCategoryChange={setSelectedCategory}
                accessFilter={accessFilter}
                onAccessFilterChange={setAccessFilter}
                ageFilter={ageFilter}
                onAgeFilterChange={setAgeFilter}
                onSelectStory={openStoryDetails}
                onReadNow={openFlipbook}
                searchInputRef={librarySearchRef}
              />
            </motion.div>
          ) : activeView === 'profiles' ? (
            <motion.div
              key="profiles-view"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <ProfilesView
                childrenList={children}
                selectedChild={selectedChild}
                isBedtime={isBedtime}
                onSelectChild={(c) => {
                  setSelectedChild(c);
                  setActiveView('home');
                }}
                onCreateChild={handleCreateChild}
                onGoToLibrary={() => handleNavigate('library')}
              />
            </motion.div>
          ) : activeView === 'activities' ? (
            <motion.div
              key="activities-view"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <ActivitiesView
                isBedtime={isBedtime}
                onBrowseLibrary={() => handleNavigate('library')}
              />
            </motion.div>
          ) : (
            <motion.div
              key="dashboard"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-12"
            >
              {/* Preserved Featured Story Banner */}
              {featuredBook && (
                <section
                  className={`relative rounded-[2rem] overflow-hidden p-8 sm:p-12 ${
                    isBedtime ? 'bg-indigo-900/60' : 'bg-indigo-700 text-white'
                  } shadow-2xl`}
                >
                  <div className="relative z-10 max-w-2xl">
                    <div className="flex items-center gap-2 mb-4">
                      <Sparkles size={18} className="text-amber-300" />
                      <span className="uppercase tracking-[0.16em] text-xs font-bold opacity-85">
                        Featured Story
                      </span>
                    </div>
                    <h2 className="font-serif text-4xl sm:text-5xl font-bold mb-4 leading-tight text-balance">
                      {featuredBook.title}
                    </h2>
                    <p className="text-base sm:text-lg opacity-90 mb-8 leading-relaxed max-w-xl">
                      {featuredBook.description}
                    </p>
                    <div className="flex flex-wrap items-center gap-4">
                      <button
                        type="button"
                        onClick={() => openFlipbook(featuredBook, progressMap.get(featuredBook.id)?.last_page || 1)}
                        className="bg-white text-indigo-800 px-8 py-3.5 rounded-xl font-bold text-base shadow-xl hover:bg-stone-50 transition-colors cursor-pointer"
                      >
                        {progressMap.get(featuredBook.id) && !progressMap.get(featuredBook.id)?.completed
                          ? 'Continue Reading'
                          : 'Start Reading'}
                      </button>
                      <button
                        type="button"
                        onClick={() => openStoryDetails(featuredBook)}
                        className="px-6 py-3.5 rounded-xl border border-white/35 text-white font-semibold text-base hover:bg-white/10 transition-colors cursor-pointer"
                      >
                        Story Details
                      </button>
                    </div>
                  </div>
                  <div className="absolute top-0 right-0 w-1/2 h-full opacity-25 sm:opacity-95 pointer-events-none">
                    <StoryArtwork
                      src={featuredBook.cover_url}
                      title={featuredBook.title}
                      category={featuredBook.category}
                      className="w-full h-full"
                      fit="cover"
                      variant="cover"
                      isBedtime={isBedtime}
                    />
                    <div
                      className={`absolute inset-0 bg-gradient-to-r ${
                        isBedtime ? 'from-indigo-950 via-indigo-900/70' : 'from-indigo-700 via-indigo-700/75'
                      } to-transparent`}
                    />
                  </div>
                </section>
              )}

              {/* Continue Reading Strip */}
              {continueReading.length > 0 && (
                <section className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="font-serif text-2xl font-bold">
                      Continue Reading for {selectedChild.name}
                    </h3>
                    <button
                      type="button"
                      onClick={() => handleNavigate('library')}
                      className={`text-sm font-semibold hover:underline cursor-pointer ${
                        isBedtime ? 'text-amber-300' : 'text-indigo-700'
                      }`}
                    >
                      Open Library
                    </button>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                    {continueReading.map(({ book, progress }) => {
                      const total = Math.max(1, book.page_count || 1);
                      const pct = Math.min(100, Math.round((progress.last_page / total) * 100));
                      return (
                        <div
                          key={book.id}
                          className={`flex items-center gap-4 p-4 rounded-2xl border ${
                            isBedtime
                              ? 'bg-indigo-900/35 border-indigo-800/60'
                              : 'bg-white border-stone-200 shadow-sm'
                          }`}
                        >
                          <button
                            type="button"
                            onClick={() => openStoryDetails(book)}
                            className="w-20 aspect-[3/4] rounded-lg overflow-hidden shrink-0 cursor-pointer"
                            aria-label={`View ${book.title}`}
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
                            <p className={`text-xs ${isBedtime ? 'text-indigo-300' : 'text-stone-500'}`}>
                              {book.category}
                            </p>
                            <h4 className="font-serif text-lg font-bold line-clamp-1">{book.title}</h4>
                            <div className="space-y-1">
                              <div className={`flex justify-between text-xs tabular-nums ${isBedtime ? 'text-indigo-300' : 'text-stone-500'}`}>
                                <span>Page {progress.last_page} of {total}</span>
                                <span>{pct}%</span>
                              </div>
                              <div className={`h-1.5 rounded-full overflow-hidden ${isBedtime ? 'bg-indigo-800' : 'bg-stone-200'}`}>
                                <div className="h-full bg-indigo-600 rounded-full" style={{ width: `${pct}%` }} />
                              </div>
                            </div>
                            <button
                              type="button"
                              onClick={() => openFlipbook(book, progress.last_page)}
                              className={`text-sm font-semibold hover:underline cursor-pointer ${
                                isBedtime ? 'text-amber-300' : 'text-indigo-700'
                              }`}
                            >
                              Resume
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </section>
              )}

              {/* Search & Category Filters */}
              <section className="space-y-4">
                <div className="flex flex-col sm:flex-row gap-4 items-stretch sm:items-center justify-between">
                  <div className="relative flex-1 max-w-md w-full">
                    <Search
                      className={`absolute left-4 top-1/2 -translate-y-1/2 ${
                        isBedtime ? 'text-indigo-300/60' : 'text-stone-400'
                      }`}
                      size={18}
                    />
                    <input
                      type="text"
                      placeholder="Search for stories, themes, categories..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className={`w-full pl-11 pr-10 py-3.5 rounded-xl border text-sm outline-none transition-colors focus:ring-2 focus:ring-indigo-500 ${
                        isBedtime
                          ? 'bg-indigo-900/35 border-indigo-800/60 text-indigo-50 placeholder:text-indigo-300/60'
                          : 'bg-white border-stone-200 text-stone-900 shadow-sm'
                      }`}
                    />
                    {searchQuery && (
                      <button
                        type="button"
                        onClick={() => setSearchQuery('')}
                        className="absolute right-3 top-1/2 -translate-y-1/2 p-1 opacity-60 hover:opacity-100 cursor-pointer"
                        aria-label="Clear search"
                      >
                        <X size={16} />
                      </button>
                    )}
                  </div>
                </div>

                <div className="flex gap-2 overflow-x-auto pb-1 no-scrollbar">
                  {['All', ...CATEGORY_NAMES].map((cat) => {
                    const active = selectedCategory === cat;
                    return (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => setSelectedCategory(cat)}
                        className={`px-4 py-2.5 rounded-xl font-semibold text-xs sm:text-sm whitespace-nowrap shrink-0 border transition-colors cursor-pointer ${
                          active
                            ? 'bg-indigo-700 text-white border-indigo-700'
                            : isBedtime
                              ? 'bg-indigo-900/35 border-indigo-800/60 hover:bg-indigo-800/60 text-indigo-200'
                              : 'bg-white border-stone-200 hover:bg-stone-100 text-stone-700 shadow-sm'
                        }`}
                      >
                        {cat}
                      </button>
                    );
                  })}
                </div>
              </section>

              {/* Recommended Stories Section */}
              <section>
                <div className="flex items-center justify-between mb-6 gap-4">
                  <div>
                    <h3 className="font-serif text-2xl sm:text-3xl font-bold">
                      Recommended for {selectedChild.name}
                    </h3>
                    <p className={`text-sm mt-1 ${isBedtime ? 'text-indigo-300' : 'text-stone-500'}`}>
                      Prioritizing stories suited for ages {selectedChild.age_group}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleNavigate('library')}
                    className={`text-sm font-semibold hover:underline whitespace-nowrap shrink-0 cursor-pointer ${
                      isBedtime ? 'text-amber-300' : 'text-indigo-700'
                    }`}
                  >
                    View Full Library
                  </button>
                </div>

                {recommendedBooks.length === 0 ? (
                  <div
                    className={`rounded-2xl border p-12 text-center space-y-3 ${
                      isBedtime
                        ? 'bg-indigo-900/25 border-indigo-800/60'
                        : 'bg-white border-stone-200'
                    }`}
                  >
                    <p className="font-serif text-xl font-bold">No stories match your filter</p>
                    <button
                      type="button"
                      onClick={() => {
                        setSearchQuery('');
                        setSelectedCategory('All');
                      }}
                      className="text-sm font-semibold text-indigo-600 dark:text-amber-300 hover:underline cursor-pointer"
                    >
                      Clear search &amp; category
                    </button>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {recommendedBooks.map((book) => (
                      <StoryCard
                        key={book.id}
                        book={book}
                        isBedtime={isBedtime}
                        progress={progressMap.get(book.id)}
                        onSelect={openStoryDetails}
                        onReadNow={openFlipbook}
                      />
                    ))}
                  </div>
                )}
              </section>

              {/* Popular Stories Section */}
              {popularBooks.length > 0 && !searchQuery && selectedCategory === 'All' && (
                <section
                  className={`pt-8 border-t ${
                    isBedtime ? 'border-indigo-800/60' : 'border-stone-200'
                  }`}
                >
                  <div className="flex items-center justify-between mb-6 gap-4">
                    <div>
                      <h3 className="font-serif text-2xl sm:text-3xl font-bold">
                        Popular Stories
                      </h3>
                      <p className={`text-sm mt-1 ${isBedtime ? 'text-indigo-300' : 'text-stone-500'}`}>
                        Beloved favorites from our illustrated collection
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleNavigate('library')}
                      className={`text-sm font-semibold hover:underline whitespace-nowrap shrink-0 cursor-pointer ${
                        isBedtime ? 'text-amber-300' : 'text-indigo-700'
                      }`}
                    >
                      Explore All
                    </button>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {popularBooks.map((book) => (
                      <StoryCard
                        key={`pop-${book.id}`}
                        book={book}
                        isBedtime={isBedtime}
                        progress={progressMap.get(book.id)}
                        onSelect={openStoryDetails}
                        onReadNow={openFlipbook}
                      />
                    ))}
                  </div>
                </section>
              )}

              {/* Recently Added Section */}
              {recentlyAddedBooks.length > 0 && !searchQuery && selectedCategory === 'All' && (
                <section
                  className={`pt-8 border-t ${
                    isBedtime ? 'border-indigo-800/60' : 'border-stone-200'
                  }`}
                >
                  <div className="flex items-center justify-between mb-6 gap-4">
                    <div>
                      <h3 className="font-serif text-2xl sm:text-3xl font-bold">
                        Recently Added
                      </h3>
                      <p className={`text-sm mt-1 ${isBedtime ? 'text-indigo-300' : 'text-stone-500'}`}>
                        Freshly published 14-page flipbooks ready to read
                      </p>
                    </div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {recentlyAddedBooks.map((book) => (
                      <StoryCard
                        key={`new-${book.id}`}
                        book={book}
                        isBedtime={isBedtime}
                        progress={progressMap.get(book.id)}
                        onSelect={openStoryDetails}
                        onReadNow={openFlipbook}
                      />
                    ))}
                  </div>
                </section>
              )}

              {/* Explore Story Categories Section */}
              <section
                className={`pt-8 border-t ${
                  isBedtime ? 'border-indigo-800/60' : 'border-stone-200'
                }`}
              >
                <div className="mb-6">
                  <h3 className="font-serif text-2xl sm:text-3xl font-bold">
                    Explore Story Categories
                  </h3>
                  <p className={`text-sm mt-1 ${isBedtime ? 'text-indigo-300' : 'text-stone-500'}`}>
                    Choose a shelf to browse inside the digital library
                  </p>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {STORY_CATEGORIES.map((cat) => {
                    const count = categoryCountMap.get(cat.name) ?? 0;
                    return (
                      <button
                        key={cat.name}
                        type="button"
                        onClick={() => {
                          setSelectedCategory(cat.name);
                          setSearchQuery('');
                          setAccessFilter('All');
                          setAgeFilter('All');
                          handleNavigate('library');
                        }}
                        className="group relative rounded-2xl p-5 text-left overflow-hidden shadow-sm hover:shadow-lg transition-transform hover:-translate-y-1 cursor-pointer min-h-[126px] flex flex-col justify-between"
                        style={{ background: cat.jacketGradient, color: cat.textHex }}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[11px] font-semibold uppercase tracking-[0.14em] opacity-80">
                            {count} {count === 1 ? 'Story' : 'Stories'}
                          </span>
                          <BookOpen size={15} style={{ color: cat.accentHex }} className="opacity-80 shrink-0" />
                        </div>
                        <div className="mt-4">
                          <h4 className="font-serif text-lg font-bold leading-snug">
                            {cat.name}
                          </h4>
                          <p className="text-xs opacity-75 line-clamp-1 mt-0.5">
                            {cat.description}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </section>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Interactive Flipbook Reader Overlay */}
      <AnimatePresence>
        {activeBook && (
          <FlipbookReader
            book={activeBook.book}
            initialPage={activeBook.startPage}
            isBedtime={isBedtime}
            onToggleBedtime={() => setIsBedtime((v) => !v)}
            onClose={() => setActiveBook(null)}
            onSaveProgress={handleSaveProgress}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
