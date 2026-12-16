const { test, expect } = require('@playwright/test');

const durations = { overhead: 11.78, 'close-racing': 9.21, fleet: 4.40, pack: 12.05 };
const names = Object.keys(durations);
const path = name => '/media/crdc/v1/' + name;

// Use a browser with H.264 support to verify decoding and playback.
test.use({ channel: 'chrome', viewport: { width: 1440, height: 900 }, reducedMotion: 'no-preference' });

test('daily selection survives a reload and only downloads one clip', async ({ page }) => {
  const files = new Set();
  page.on('request', request => {
    if (request.url().endsWith('.mp4')) files.add(new URL(request.url()).pathname);
  });
  const response = await page.goto('/');
  const isCanonical = new URL(response.url()).hostname === 'v-15.org';
  expect(/noindex/i.test(response.headers()['x-robots-tag'] || '')).toBe(!isCanonical);
  const video = page.locator('main video');
  await expect(video).toHaveAttribute('src', /\/media\/crdc\/v1\/.+\.mp4$/);
  const url = await video.getAttribute('src');
  expect(names.map(name => path(name) + '.mp4')).toContain(url);
  await page.reload();
  await expect(video).toHaveAttribute('src', url);
  await expect.poll(() => video.evaluate(v => v.currentTime)).toBeGreaterThan(0.1);
  expect([...files]).toEqual([url]);
});

for (const name of names) {
  test(name + ' plays over its poster and can be paused and resumed', async ({ page }, testInfo) => {
    await page.goto('/?hero=' + name);
    const video = page.locator('main video');
    await expect(video).toHaveAttribute('src', path(name) + '.mp4');
    await expect(video).toHaveAttribute('poster', path(name) + '.webp');
    await expect(page.locator('main img').first()).toHaveAttribute('src', path(name) + '.webp');
    await expect.poll(() => video.evaluate(v => v.currentTime)).toBeGreaterThan(0.25);
    expect(await video.evaluate(v => v.muted && v.loop && v.playsInline && v.videoWidth === 768)).toBe(true);
    expect(await video.evaluate(v => v.duration)).toBeCloseTo(durations[name], 1);
    await page.getByRole('button', { name: 'Pause background video' }).click();
    expect(await video.evaluate(v => v.paused)).toBe(true);
    await page.screenshot({ path: testInfo.outputPath(name + '.png') });
    await page.getByRole('button', { name: 'Play background video' }).click();
    await expect.poll(() => video.evaluate(v => v.paused)).toBe(false);
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await expect(video).toHaveCount(0);
    await expect(page.locator('main img').first()).toBeVisible();
  });
}

test('narrow screens and reduced motion load the selected poster without any MP4', async ({ page }, testInfo) => {
  const downloads = [];
  page.on('request', request => {
    if (request.url().endsWith('.mp4')) downloads.push(request.url());
  });
  for (const width of [390, 1440]) {
    await page.setViewportSize({ width, height: 844 });
    await page.emulateMedia({ reducedMotion: width === 390 ? 'no-preference' : 'reduce' });
    await page.goto('/?hero=pack');
    const image = page.locator('main img').first();
    await expect(image).toHaveAttribute('src', path('pack') + '.webp');
    await expect.poll(() => image.evaluate(img => img.naturalWidth)).toBe(768);
    await expect(page.locator('video')).toHaveCount(0);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    await page.screenshot({ path: testInfo.outputPath('static-' + width + '.png') });
    // Unmount before changing the viewport for the next case.
    await page.goto('about:blank');
  }
  expect(downloads).toEqual([]);
});

test('MP4 single-range probes, tails, invalid offsets and validators', async ({ request }) => {
  for (const name of names) {
    const url = path(name) + '.mp4';
    const full = await request.get(url);
    expect(full.status()).toBe(200);
    expect(full.headers()['content-type']).toMatch(/^video\/mp4/);
    expect(full.headers()['x-robots-tag']).toMatch(/noindex/);
    const data = await full.body();
    const size = data.length;
    // Bound transfer per second as well as total size for the longer cuts.
    expect(size / durations[name]).toBeLessThan(150000);
    expect(size).toBeLessThan(1750000);
    expect(full.headers()['cache-control']).toContain('immutable');
    const range = (value, headers = {}) => request.get(url, { headers: { Range: 'bytes=' + value, ...headers } });
    for (const [value, offset] of [['0-1', 0], ['-2', size - 2], [(size - 2) + '-', size - 2]]) {
      const part = await range(value);
      expect(part.status()).toBe(206);
      expect(part.headers()['content-range']).toBe(`bytes ${offset}-${offset + 1}/${size}`);
      expect(await part.body()).toEqual(data.subarray(offset, offset + 2));
    }
    const past = await range(size + '-');
    expect(past.status()).toBe(416);
    expect(past.headers()['content-range']).toBe('bytes */' + size);
    expect((await range('0-1', { 'If-Range': '"unrelated"' })).status()).toBe(200);
  }
});
