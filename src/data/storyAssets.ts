import coverBedtime from '../assets/images/sample_cover_bedtime_1798279285774.jpg';
import coverFairy from '../assets/images/sample_cover_fairy_1798279288485.jpg';
import coverAdventure from '../assets/images/sample_cover_adventure_1798279284875.jpg';
import coverNature from '../assets/images/sample_cover_nature_1798279287644.jpg';
import coverFriendship from '../assets/images/sample_cover_friendship_1798279288595.jpg';
import spreadSky from '../assets/images/sample_spread_sky_1798279286911.jpg';

import storyButterfly from '../assets/images/story_cover_butterfly_1798280926882.jpg';
import storyStar from '../assets/images/story_cover_little_star_1798280928548.jpg';
import storyOliver from '../assets/images/story_cover_oliver_fox_1798280928225.jpg';
import storyMermaid from '../assets/images/story_cover_mermaid_pearl_1798280928575.jpg';
import storyBenny from '../assets/images/story_cover_benny_garden_1798280928618.jpg';
import storyCloud from '../assets/images/story_cover_cloud_rainbow_1798280926242.jpg';

const RASTER_ASSET_MAP: Record<string, string> = {
  'sample:bedtime': coverBedtime,
  'sample:fairy': coverFairy,
  'sample:adventure': coverAdventure,
  'sample:nature': coverNature,
  'sample:friendship': coverFriendship,
  'sample:spread-sky': spreadSky,

  'story:butterfly': storyButterfly,
  'story:star': storyStar,
  'story:oliver': storyOliver,
  'story:mermaid': storyMermaid,
  'story:benny': storyBenny,
  'story:cloud': storyCloud,
};

/**
 * Resolves a bundled raster asset key (`story:*` or `sample:*`)
 * or returns any direct/external image URL untouched.
 * Returns empty string for `scene:*` keys (handled by StorySceneArt).
 */
export function resolveStoryImage(source?: string | null): string {
  if (!source) return '';
  if (source.startsWith('scene:')) return '';
  if (source in RASTER_ASSET_MAP) {
    return RASTER_ASSET_MAP[source];
  }
  return source;
}

export function isSceneIllustration(source?: string | null): boolean {
  return Boolean(source && source.startsWith('scene:'));
}
