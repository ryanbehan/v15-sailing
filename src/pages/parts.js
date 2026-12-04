import Seo from '../components/Seo';
import { getParts } from '../lib/content';

export default function Parts({ parts }) {
  return (
    <>
      <Seo
        title="Vanguard 15 Parts & Vendors"
        description="Find replacement Vanguard 15 sailing parts, browse the parts finder, and explore rigging, hardware, sails, spars, and vendor resources."
        path="/parts/"
        type="CollectionPage"
      />
      <div className="py-8">
        <p className="font-mono text-xs uppercase tracking-[0.3em] text-signal mb-4">Index / Parts</p>
        <h1 className="text-4xl font-black uppercase tracking-tight mb-4">Parts Recommendations</h1>
        <p className="text-white/70 max-w-3xl mb-4">
          The Vanguard 15 is out of production, so parts come from several vendors. Use the{' '}
          <a href="/parts/catalog/" className="text-signal underline">parts finder</a>{' '}
          to see every vendor we know that carries a given part, with links to their V15 pages.
        </p>
        <p className="text-white/70 max-w-3xl mb-8">
          <strong className="text-white">Class sails:</strong> North Sails makes the Vanguard 15 sails and states that its design is the only one the class allows. Sails from other makers, including Neil Pryde Sails, are for practice or club use and are not class-legal. These are plain links with no affiliate tracking; always confirm stock with the vendor.
        </p>
        <ul className="divide-y divide-white/10 border-y border-white/10">
          {parts.map((p) => (
            <li key={p.url} className="py-5">
              <a href={p.url} target="_blank" rel="noopener" className="text-lg font-bold uppercase tracking-wide text-white hover:text-signal transition">
                {p.name}
              </a>
              <p className="text-sm text-white/55 mt-1">{p.description}</p>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}

export async function getStaticProps() {
  const parts = await getParts();
  return { props: { parts } };
}
