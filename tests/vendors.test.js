import fs from 'fs';
import path from 'path';
import vendors from '../content/vendors.json';
import catalog from '../content/parts-catalog.json';

const root = path.join(__dirname, '..');
const read = (f) => fs.readFileSync(path.join(root, f), 'utf8');

const vendorUrls = [];
vendors.groups.forEach((g) => g.vendors.forEach((v) => {
  vendorUrls.push(v.url);
  (v.links || []).forEach((l) => vendorUrls.push(l.url));
}));
vendorUrls.push(vendors.manufacturer.url);

const catalogUrls = catalog.flatMap((p) => p.vendors.map((v) => v.url));
const hostOf = (u) => new URL(u).hostname.replace(/^www\./, '');
const knownHosts = new Set(vendorUrls.map(hostOf));

const docFiles = [
  ...fs.readdirSync(path.join(root, 'doc/parts')).filter((f) => f.endsWith('.md')).map((f) => `doc/parts/${f}`),
  ...fs.readdirSync(path.join(root, 'doc/part-finder')).filter((f) => f.endsWith('.md')).map((f) => `doc/part-finder/${f}`),
];
const docUrls = docFiles.flatMap((f) => [...read(f).matchAll(/https?:\/\/[^\s)>\]"]+/g)].map((m) => m[0].replace(/[.,;]+$/, '')));

describe('single vendor source (content/vendors.json)', () => {
  test('has one entry per vendor, with https URLs', () => {
    const ids = vendors.groups.flatMap((g) => g.vendors.map((v) => v.id));
    expect(new Set(ids).size).toBe(ids.length);
    vendors.groups.forEach((g) => expect(g.vendors.length).toBeGreaterThan(0));
    vendorUrls.forEach((u) => expect(u).toMatch(/^https:\/\//));
  });

  test('legacy duplicate vendor lists stay deleted', () => {
    expect(fs.existsSync(path.join(root, 'content/parts'))).toBe(false);
    expect(fs.existsSync(path.join(root, 'doc/parts/vendors.md'))).toBe(false);
  });

  test('every vendor host in the parts finder is a vendor listed in vendors.json', () => {
    catalogUrls.forEach((u) => expect(knownHosts).toContain(hostOf(u)));
  });

  test('every external vendor host in the parts docs is listed in vendors.json', () => {
    docUrls.forEach((u) => expect(knownHosts).toContain(hostOf(u)));
  });

  test('removed vendors do not come back', () => {
    const everything = [JSON.stringify(vendors), JSON.stringify(catalog), ...docFiles.map(read)].join('\n').toLowerCase();
    expect(everything).not.toContain('toad');
    expect(everything).not.toContain('westmarine.com');
  });

  test('parts partners block has no sponsor names, prices or affiliate links', () => {
    const src = read('src/components/VendorDirectory.js');
    expect(vendors.partnersContact).toBe('skipper@v-15.org');
    expect(src).not.toMatch(/affiliate\s*=|\?tag=|\$\d/);
  });
});
