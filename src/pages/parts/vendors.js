import Seo from '../../components/Seo';
import { WhereToBuy, PartsPartners } from '../../components/VendorDirectory';

export default function PartsVendors() {
  return (
    <>
      <Seo
        title="Vanguard 15 Parts Vendors"
        description="Where to buy Vanguard 15 parts: class sails, rigging and hardware, foils and spars, covers and dollies, grouped by what each vendor supplies."
        path="/parts/vendors/"
        type="CollectionPage"
      />
      <div className="py-8">
        <p className="font-mono text-xs uppercase tracking-[0.3em] text-signal mb-4">Index / Parts / Vendors</p>
        <h1 className="text-4xl font-black uppercase tracking-tight mb-4">Vanguard 15 Parts Vendors</h1>
        <p className="text-white/70 max-w-3xl mb-8">
          Use the{' '}
          <a href="/parts/catalog/" className="text-signal underline">parts finder</a>{' '}
          to see every vendor for a given part.
        </p>
        <WhereToBuy />
        <PartsPartners />
      </div>
    </>
  );
}
