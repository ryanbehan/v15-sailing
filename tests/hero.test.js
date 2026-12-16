import { dailyClip } from '../src/lib/heroClips';

test('the same local date gets one clip, four separate dates rotate through the set', () => {
  const days = Array.from({ length: 5 }, (_, offset) => {
    const morning = dailyClip(new Date(2026, 11, 15 + offset, 0, 0));
    expect(dailyClip(new Date(2026, 11, 15 + offset, 23, 59))).toEqual(morning);
    return morning.id;
  });
  expect(days).toEqual(['overhead', 'close-racing', 'fleet', 'pack', 'overhead']);
});

test.each([[2026, 11, 31], [2026, 2, 8], [2026, 10, 1], [2028, 1, 29]])(
  'rotation advances across calendar boundaries from %i-%i-%i', (year, month, date) => {
    const clips = [0, 1, 2, 3].map(n => dailyClip(new Date(year, month, date + n)).id);
    expect(new Set(clips).size).toBe(4);
  },
);

test('preview overrides use only known clip names', () => {
  const today = new Date(2026, 11, 15);
  expect(dailyClip(today, 'pack').id).toBe('pack');
  expect(dailyClip(today, 'https://example.com/test.mp4')).toEqual(dailyClip(today));
});
