import SectionHeading from './SectionHeading';
import vendors from '../../content/vendors.json';

export function WhereToBuy({ headingLevel = 'h2' }) {
  return (
    <section>
      <SectionHeading as={headingLevel} className="text-2xl font-black uppercase tracking-tight mb-3">Where to buy</SectionHeading>
      <p className="text-white/70 max-w-3xl mb-4">{vendors.intro}</p>
      <p className="text-white/70 max-w-3xl mb-8">
        <strong className="text-white">Class sails:</strong> {vendors.classSailsNote} These are plain links with no affiliate tracking; always confirm stock with the vendor.
      </p>
      {vendors.groups.map((group) => (
        <div key={group.id} className="mb-8">
          <SectionHeading as="h3" className="font-mono text-xs uppercase tracking-[0.3em] text-signal mb-2">{group.title}</SectionHeading>
          <ul className="divide-y divide-white/10 border-y border-white/10">
            {group.vendors.map((p) => (
              <li key={p.id} className="py-5">
                <a href={p.url} target="_blank" rel="noopener" className="text-lg font-bold uppercase tracking-wide text-white hover:text-signal transition">
                  {p.name}
                </a>
                <p className="text-sm text-white/55 mt-1">{p.description}</p>
                {p.links && (
                  <p className="text-sm text-white/55 mt-1">
                    More:{' '}
                    {p.links.map((l, i) => (
                      <span key={l.url}>
                        {i > 0 && ' · '}
                        <a href={l.url} target="_blank" rel="noopener" className="text-signal underline">{l.label}</a>
                      </span>
                    ))}
                  </p>
                )}
              </li>
            ))}
          </ul>
        </div>
      ))}
      <p className="text-sm text-white/55 max-w-3xl mb-8">
        <strong className="text-white/80">{vendors.manufacturer.name}:</strong> {vendors.manufacturer.description}{' '}
        <a href={vendors.manufacturer.url} target="_blank" rel="noopener" className="text-signal underline">{vendors.manufacturer.linkLabel}</a>
      </p>
    </section>
  );
}

export function PartsPartners({ headingLevel = 'h2' }) {
  return (
    <section>
      <SectionHeading as={headingLevel} className="text-2xl font-black uppercase tracking-tight mb-3">Parts partners</SectionHeading>
      <p className="text-white/70 max-w-3xl">
        v-15.org welcomes support from vendors who stock V15 parts. To talk about becoming a parts partner, contact{' '}
        <a href={`mailto:${vendors.partnersContact}`} className="text-signal underline">{vendors.partnersContact}</a>.
      </p>
    </section>
  );
}
