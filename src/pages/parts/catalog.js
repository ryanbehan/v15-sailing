import Seo from '../../components/Seo';
import { useState } from 'react';
import PartCard from '../../components/PartCard';
import partsData from '../../../content/parts-catalog.json';

export default function PartsCatalog() {
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('All');

    const categories = ['All', ...new Set(partsData.map(p => p.category))];

    const filteredParts = partsData.filter(part => {
        const matchesSearch = part.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            part.id.includes(searchTerm) ||
            part.vendors.some(v => v.name.toLowerCase().includes(searchTerm.toLowerCase())) ||
            part.description.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesCategory = selectedCategory === 'All' || part.category === selectedCategory;
        return matchesSearch && matchesCategory;
    });

    return (
        <>
            <Seo
                title="Vanguard 15 Parts Finder"
                description="Search the Vanguard 15 parts catalog by name or part number, filter by category, and compare replacement hardware and rigging options from vendors."
                path="/parts/catalog/"
                type="CollectionPage"
            />

            <div className="container mx-auto px-4 py-8">
                <div className="text-center mb-12">
                    <p className="font-mono text-xs uppercase tracking-[0.3em] text-signal mb-4">Tool / Parts Finder</p>
                    <h1 className="text-4xl font-black uppercase tracking-tight mb-4">Vanguard 15 Parts Finder</h1>
                    <p className="text-xl text-white/60 max-w-2xl mx-auto font-light">
                        Find the exact part you need and compare every vendor we know carries it.
                    </p>
                    <p className="text-sm text-white/50 max-w-2xl mx-auto mt-4">
                        The Vanguard 15 is out of production, so stock changes and some original parts are no longer sold. Links go straight to each vendor&apos;s V15 page where one exists. Check availability with the vendor before ordering. These are plain links; V-15 Sailing earns nothing from them.
                    </p>
                </div>

                <div className="bg-panel border border-white/10 p-6 mb-8">
                    <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
                        <div className="w-full md:w-1/3">
                            <label htmlFor="search" className="sr-only">Search parts</label>
                            <div className="relative">
                                <input
                                    type="text"
                                    id="search"
                                    placeholder="Search by name, part number, or description..."
                                    className="w-full pl-10 pr-4 py-2 bg-ink border border-white/15 text-white placeholder-white/60 font-mono text-sm focus:outline-none focus:border-signal"
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                />
                                <svg className="w-5 h-5 text-white/60 absolute left-3 top-2.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                                </svg>
                            </div>
                        </div>

                        <div className="flex gap-2 overflow-x-auto pb-2 md:pb-0 w-full md:w-auto">
                            {categories.map(category => (
                                <button
                                    key={category}
                                    onClick={() => setSelectedCategory(category)}
                                    className={`px-4 py-2 font-mono text-xs uppercase tracking-[0.15em] whitespace-nowrap transition-colors ${selectedCategory === category
                                            ? 'bg-signal text-white'
                                            : 'bg-transparent text-white/60 hover:text-white border border-white/20'
                                        }`}
                                >
                                    {category}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredParts.map(part => (
                        <PartCard key={part.id} part={part} />
                    ))}
                </div>

                {filteredParts.length === 0 && (
                    <div className="text-center py-12">
                        <p className="text-white/50 text-lg">No parts found matching your criteria.</p>
                        <button
                            onClick={() => { setSearchTerm(''); setSelectedCategory('All'); }}
                            className="mt-4 font-mono text-xs uppercase tracking-[0.2em] text-signal hover:text-white transition"
                        >
                            Clear all filters
                        </button>
                    </div>
                )}
            </div>
        </>
    );
}
