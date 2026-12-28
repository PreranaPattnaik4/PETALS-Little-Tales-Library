import React, { useState } from 'react';
import { BookOpen } from 'lucide-react';
import { getCategoryMeta } from '../data/categories';
import { resolveStoryImage, isSceneIllustration } from '../data/storyAssets';
import { StorySceneArt } from './StorySceneArt';

interface StoryArtworkProps {
  src?: string | null;
  title: string;
  category: string;
  alt?: string;
  className?: string;
  fit?: 'cover' | 'contain';
  variant?: 'cover' | 'page';
  isBedtime?: boolean;
}

/**
 * Renders a storybook cover or page illustration safely:
 * - Routes `scene:*` identifiers to the pastel watercolor SVG scene engine.
 * - Resolves bundled `story:*` / `sample:*` raster covers and external URLs.
 * - Falls back to a refined archival hardcover jacket if missing/broken.
 */
export const StoryArtwork: React.FC<StoryArtworkProps> = ({
  src,
  title,
  category,
  alt,
  className = '',
  fit = 'cover',
  variant = 'cover',
  isBedtime = false,
}) => {
  const [failed, setFailed] = useState(false);

  if (src && isSceneIllustration(src)) {
    return (
      <StorySceneArt
        source={src}
        title={alt || title}
        aspect={variant}
        className={className}
      />
    );
  }

  const resolved = resolveStoryImage(src);
  const meta = getCategoryMeta(category);
  const showFallback = !resolved || failed;

  if (showFallback) {
    if (variant === 'page') {
      return (
        <div
          className={`flex flex-col items-center justify-center p-6 text-center rounded-xl border ${
            isBedtime
              ? 'bg-indigo-950/60 border-indigo-400/20 text-indigo-100'
              : 'bg-[#f4ecdc] border-[#e2d6bf] text-stone-700'
          } ${className}`}
        >
          <BookOpen className="opacity-40 mb-3" size={28} />
          <p className="font-serif text-base font-semibold tracking-tight max-w-xs">
            Illustrated Scene
          </p>
          <p className="text-xs opacity-65 mt-1 max-w-[220px]">
            {alt || title}
          </p>
        </div>
      );
    }

    return (
      <div
        className={`relative flex flex-col justify-between p-6 text-left select-none overflow-hidden ${className}`}
        style={{ background: meta.jacketGradient, color: meta.textHex }}
        role="img"
        aria-label={alt || `${title} hardcover jacket`}
      >
        <div
          className="absolute inset-3 rounded-sm pointer-events-none opacity-40"
          style={{ border: `1px solid ${meta.accentHex}` }}
        />
        <div
          className="absolute inset-y-0 left-0 w-4 pointer-events-none"
          style={{
            background:
              'linear-gradient(90deg, rgba(0,0,0,0.32) 0%, rgba(0,0,0,0.08) 65%, transparent 100%)',
          }}
        />
        <div className="relative z-10 flex items-center justify-between gap-2 pl-1">
          <span
            className="text-[10px] font-semibold uppercase tracking-[0.18em] opacity-85 truncate"
            style={{ color: meta.accentHex }}
          >
            {meta.shortLabel}
          </span>
          <BookOpen size={14} style={{ color: meta.accentHex }} className="shrink-0 opacity-75" />
        </div>
        <div className="relative z-10 pl-1 my-auto py-4">
          <p className="font-serif text-xl sm:text-2xl font-bold leading-snug tracking-tight text-balance">
            {title}
          </p>
          <div className="w-10 h-px mt-4 opacity-70" style={{ backgroundColor: meta.accentHex }} />
        </div>
        <div className="relative z-10 pl-1">
          <p className="text-[11px] opacity-75 tracking-wide">PETALS Creative Studio</p>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`relative overflow-hidden ${
        fit === 'contain' && variant !== 'page'
          ? isBedtime
            ? 'bg-[#191628]'
            : 'bg-[#f4eee0]'
          : 'bg-transparent'
      } ${className}`}
    >
      <img
        src={resolved}
        alt={alt || title}
        loading="lazy"
        decoding="async"
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className={`w-full h-full ${fit === 'contain' ? 'object-contain' : 'object-cover'}`}
      />
    </div>
  );
};

interface ChildAvatarProps {
  name: string;
  avatar?: string;
  sizeClass?: string;
  textClass?: string;
}

const AVATAR_PALETTES = [
  'bg-indigo-700 text-indigo-50',
  'bg-amber-700 text-amber-50',
  'bg-emerald-800 text-emerald-50',
  'bg-rose-800 text-rose-50',
  'bg-sky-800 text-sky-50',
];

export const ChildAvatar: React.FC<ChildAvatarProps> = ({
  name,
  avatar,
  sizeClass = 'w-10 h-10',
  textClass = 'text-sm',
}) => {
  const [failed, setFailed] = useState(false);
  const initial = (name || 'R').trim().charAt(0).toUpperCase();
  const paletteIndex =
    name.split('').reduce((sum, ch) => sum + ch.charCodeAt(0), 0) % AVATAR_PALETTES.length;

  if (!avatar || failed) {
    return (
      <div
        className={`${sizeClass} rounded-full flex items-center justify-center font-serif font-bold select-none shrink-0 ${AVATAR_PALETTES[paletteIndex]} ${textClass}`}
        aria-label={`${name} avatar`}
      >
        {initial}
      </div>
    );
  }

  return (
    <img
      src={avatar}
      alt={name}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={`${sizeClass} rounded-full object-cover shrink-0`}
    />
  );
};
