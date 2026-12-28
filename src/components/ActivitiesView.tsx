import React from 'react';
import { BookOpen, Sparkles } from 'lucide-react';

interface ActivitiesViewProps {
  isBedtime: boolean;
  onBrowseLibrary: () => void;
}

export const ActivitiesView: React.FC<ActivitiesViewProps> = ({
  isBedtime,
  onBrowseLibrary,
}) => (
  <div className="max-w-3xl space-y-8 py-6">
    <header className={`border-b pb-6 ${isBedtime ? 'border-indigo-800/60' : 'border-stone-200'}`}>
      <p className={`text-xs font-semibold uppercase tracking-[0.16em] mb-2 ${isBedtime ? 'text-amber-300' : 'text-amber-800'}`}>
        Coming Soon
      </p>
      <h2 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight">
        Story Activities &amp; Printables
      </h2>
      <p className={`mt-3 text-base leading-relaxed ${isBedtime ? 'text-indigo-200/85' : 'text-stone-600'}`}>
        Creative coloring pages, gentle discussion questions, and story-linked activities are planned to launch alongside the finalized story collection.
      </p>
    </header>

    <div
      className={`rounded-2xl border p-8 flex flex-col sm:flex-row sm:items-center gap-6 ${
        isBedtime
          ? 'bg-indigo-900/35 border-indigo-800/60'
          : 'bg-white border-stone-200 shadow-sm'
      }`}
    >
      <div
        className={`w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 ${
          isBedtime ? 'bg-indigo-800/80 text-amber-300' : 'bg-[#f4eee0] text-indigo-800'
        }`}
      >
        <Sparkles size={26} />
      </div>
      <div className="flex-1 space-y-1">
        <h3 className="font-serif text-xl font-bold">Planned Companion Experiences</h3>
        <p className={`text-sm leading-relaxed ${isBedtime ? 'text-indigo-200/80' : 'text-stone-600'}`}>
          Audio read-aloud narration, synchronized page transitions, multilingual editions, and parent-managed activity sheets are prepared in the architecture and will be activated in a future update.
        </p>
      </div>
    </div>

    <div>
      <button
        type="button"
        onClick={onBrowseLibrary}
        className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-indigo-700 hover:bg-indigo-600 text-white text-sm font-semibold transition-colors cursor-pointer"
      >
        <BookOpen size={16} />
        Browse Story Library
      </button>
    </div>
  </div>
);
