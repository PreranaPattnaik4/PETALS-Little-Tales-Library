import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Plus, Check, BookOpen } from 'lucide-react';
import { Child } from '../types';
import { AGE_GROUPS } from '../data/categories';
import { ChildAvatar } from './StoryArtwork';

interface ProfilesViewProps {
  childrenList: Child[];
  selectedChild: Child;
  isBedtime: boolean;
  onSelectChild: (child: Child) => void;
  onCreateChild: (name: string, ageGroup: string) => Promise<void>;
  onGoToLibrary: () => void;
}

export const ProfilesView: React.FC<ProfilesViewProps> = ({
  childrenList,
  selectedChild,
  isBedtime,
  onSelectChild,
  onCreateChild,
  onGoToLibrary,
}) => {
  const [name, setName] = useState('');
  const [ageGroup, setAgeGroup] = useState<string>(AGE_GROUPS[0]);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [showForm, setShowForm] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = name.trim();
    if (!trimmed) {
      setError('Please enter a name for the reader profile.');
      return;
    }
    setError('');
    setSubmitting(true);
    try {
      await onCreateChild(trimmed, ageGroup);
      setName('');
      setAgeGroup(AGE_GROUPS[0]);
      setShowForm(false);
    } catch {
      setError('Could not save profile right now. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-10">
      <header className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b pb-6 border-stone-200 dark:border-indigo-800/60">
        <div>
          <p className={`text-xs font-semibold uppercase tracking-[0.16em] mb-2 ${isBedtime ? 'text-indigo-300' : 'text-stone-500'}`}>
            Family Reading Space
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight">
            Reader Profiles
          </h2>
          <p className={`mt-2 max-w-xl text-sm sm:text-base ${isBedtime ? 'text-indigo-200/80' : 'text-stone-600'}`}>
            Reading progress and story recommendations are saved separately for each child profile.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowForm((v) => !v)}
          className={`inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
            isBedtime
              ? 'bg-indigo-600 hover:bg-indigo-500 text-white'
              : 'bg-indigo-700 hover:bg-indigo-600 text-white'
          }`}
        >
          <Plus size={16} />
          {showForm ? 'Cancel' : 'Add Profile'}
        </button>
      </header>

      {showForm && (
        <motion.form
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          onSubmit={handleSubmit}
          className={`rounded-2xl border p-6 sm:p-8 max-w-xl space-y-5 ${
            isBedtime
              ? 'bg-indigo-900/40 border-indigo-800/70'
              : 'bg-white border-stone-200 shadow-sm'
          }`}
        >
          <h3 className="font-serif text-xl font-bold">New Child Profile</h3>

          <div className="space-y-2">
            <label htmlFor="profile-name" className="block text-sm font-medium">
              Reader&rsquo;s Name
            </label>
            <input
              id="profile-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Sam"
              maxLength={40}
              className={`w-full px-4 py-2.5 rounded-xl border text-sm outline-none focus:ring-2 focus:ring-indigo-500 ${
                isBedtime
                  ? 'bg-indigo-950/60 border-indigo-700 text-indigo-50 placeholder:text-indigo-400'
                  : 'bg-stone-50 border-stone-200 text-stone-900'
              }`}
            />
          </div>

          <div className="space-y-2">
            <span className="block text-sm font-medium">Age Group</span>
            <div className="flex flex-wrap gap-2">
              {AGE_GROUPS.map((group) => (
                <button
                  key={group}
                  type="button"
                  onClick={() => setAgeGroup(group)}
                  className={`px-4 py-2 rounded-xl text-sm font-medium border transition-colors cursor-pointer ${
                    ageGroup === group
                      ? 'bg-indigo-700 text-white border-indigo-700'
                      : isBedtime
                        ? 'border-indigo-700 text-indigo-200 hover:bg-indigo-800/60'
                        : 'border-stone-200 text-stone-700 hover:bg-stone-100'
                  }`}
                >
                  Ages {group}
                </button>
              ))}
            </div>
          </div>

          {error && (
            <p className="text-sm text-rose-600 dark:text-rose-300" role="alert">
              {error}
            </p>
          )}

          <div className="flex items-center gap-3 pt-2">
            <button
              type="submit"
              disabled={submitting}
              className="px-5 py-2.5 rounded-xl bg-indigo-700 hover:bg-indigo-600 text-white text-sm font-semibold disabled:opacity-50 cursor-pointer transition-colors"
            >
              {submitting ? 'Saving...' : 'Create Profile'}
            </button>
            <button
              type="button"
              onClick={() => {
                setShowForm(false);
                setError('');
              }}
              className={`px-4 py-2.5 rounded-xl text-sm font-medium cursor-pointer ${
                isBedtime ? 'text-indigo-300 hover:bg-white/5' : 'text-stone-600 hover:bg-stone-100'
              }`}
            >
              Cancel
            </button>
          </div>
        </motion.form>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {childrenList.map((child) => {
          const isActive = child.id === selectedChild.id;
          return (
            <div
              key={child.id}
              className={`rounded-2xl border p-6 flex flex-col gap-5 transition-colors ${
                isActive
                  ? isBedtime
                    ? 'bg-indigo-900/55 border-indigo-400'
                    : 'bg-white border-indigo-600 shadow-md'
                  : isBedtime
                    ? 'bg-indigo-900/30 border-indigo-800/60'
                    : 'bg-white border-stone-200 shadow-sm'
              }`}
            >
              <div className="flex items-center gap-4">
                <ChildAvatar
                  name={child.name}
                  avatar={child.avatar}
                  sizeClass="w-16 h-16"
                  textClass="text-2xl"
                />
                <div className="min-w-0">
                  <h3 className="font-serif text-xl font-bold truncate">{child.name}</h3>
                  <p className={`text-sm ${isBedtime ? 'text-indigo-300' : 'text-stone-500'}`}>
                    Ages {child.age_group}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 pt-4 border-t border-stone-200/80 dark:border-indigo-800/60">
                {isActive ? (
                  <>
                    <span className={`inline-flex items-center gap-1.5 text-sm font-semibold ${isBedtime ? 'text-amber-300' : 'text-indigo-700'}`}>
                      <Check size={16} /> Active Reader
                    </span>
                    <button
                      type="button"
                      onClick={onGoToLibrary}
                      className={`ml-auto inline-flex items-center gap-1.5 text-sm font-medium hover:underline cursor-pointer ${
                        isBedtime ? 'text-indigo-200' : 'text-stone-700'
                      }`}
                    >
                      <BookOpen size={15} /> Open Library
                    </button>
                  </>
                ) : (
                  <button
                    type="button"
                    onClick={() => onSelectChild(child)}
                    className={`w-full px-4 py-2.5 rounded-xl text-sm font-semibold border transition-colors cursor-pointer ${
                      isBedtime
                        ? 'border-indigo-600 text-indigo-100 hover:bg-indigo-800/60'
                        : 'border-stone-200 text-stone-800 hover:bg-stone-100'
                    }`}
                  >
                    Switch to {child.name}
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>

      <section
        className={`pt-6 border-t text-sm space-y-1 ${
          isBedtime ? 'border-indigo-800/60 text-indigo-300' : 'border-stone-200 text-stone-500'
        }`}
      >
        <p className="font-semibold">Future Parent Controls — Coming Soon</p>
        <p>PIN-protected parent settings, reading time goals, and language preferences are planned for an upcoming phase.</p>
      </section>
    </div>
  );
};
