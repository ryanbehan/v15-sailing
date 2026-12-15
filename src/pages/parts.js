import Seo from '../components/Seo';
import { WhereToBuy, PartsPartners } from '../components/VendorDirectory';

export default function Parts() {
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
        <p className="text-white/70 max-w-3xl mb-8">
          Use the{' '}
          <a href="/parts/catalog/" className="text-signal underline">parts finder</a>{' '}
          to see every vendor we know that carries a given part, with links to their V15 pages.
        </p>
        <WhereToBuy />
        <PartsPartners />
      </div>
    </>
  );
}
