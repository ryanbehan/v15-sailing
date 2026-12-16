export const HERO_CLIPS = [
  { id: 'overhead', alt: 'A dinghy rounding a mark, viewed from above' },
  { id: 'close-racing', alt: 'Two dinghies racing close together at a mark' },
  { id: 'fleet', alt: 'A fleet of dinghies sailing in line' },
  { id: 'pack', alt: 'A pack of racing dinghies crossing through each other’s wakes' },
];

// Count local calendar dates, not 24-hour intervals across daylight saving changes.
export function dailyClip(date, override) {
  const chosen = HERO_CLIPS.find(clip => clip.id === override);
  if (chosen) return chosen;
  const localDate = Date.UTC(date.getFullYear(), date.getMonth(), date.getDate());
  const day = (localDate - Date.UTC(2026, 11, 15)) / 86400000;
  const index = ((day % HERO_CLIPS.length) + HERO_CLIPS.length) % HERO_CLIPS.length;
  return HERO_CLIPS[index];
}
