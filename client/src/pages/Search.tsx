import { useState } from 'react';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { Search as SearchIcon, X, TrendingUp } from 'lucide-react';
import { ProductCard } from '@/components/ProductCard';

const trendingSearches = ['Hoodies', 'Sneakers', 'Vintage', 'Black', 'Designer', 'Sale'];

const allProducts = [
  { id: 'search-1', name: 'Oversized Graphic Tee', price: 89, image: 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=300&h=400&fit=crop', isNew: true, category: 'clothes' },
  { id: 'search-2', name: 'Vintage Wash Hoodie', price: 149, originalPrice: 189, image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=300&h=400&fit=crop', isSale: true, category: 'clothes' },
  { id: 'search-3', name: 'Retro Runner 3000', price: 189, image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=300&h=400&fit=crop', isNew: true, category: 'shoes' },
  { id: 'search-4', name: 'Leather Crossbody Bag', price: 189, image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=300&h=400&fit=crop', isNew: true, category: 'accessories' },
  { id: 'search-5', name: 'Minimalist Watch', price: 299, originalPrice: 399, image: 'https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=300&h=400&fit=crop', isSale: true, category: 'accessories' },
  { id: 'search-6', name: 'Classic High Tops', price: 129, image: 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=300&h=400&fit=crop', category: 'shoes' },
  { id: 'search-7', name: 'Tech Fleece Joggers', price: 119, image: 'https://images.unsplash.com/photo-1552902875-9ac1f9fe0c09?w=300&h=400&fit=crop', isNew: true, category: 'clothes' },
  { id: 'search-8', name: 'Aviator Sunglasses', price: 179, image: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=300&h=400&fit=crop', category: 'accessories' },
];

export default function Search() {
  const [query, setQuery] = useState('');
  const [recentSearches, setRecentSearches] = useState<string[]>(['Streetwear', 'Nike', 'Accessories']);

  const filteredProducts = query.length > 0 
    ? allProducts.filter(p => 
        p.name.toLowerCase().includes(query.toLowerCase()) ||
        p.category.toLowerCase().includes(query.toLowerCase())
      )
    : [];

  const handleSearch = (term: string) => {
    setQuery(term);
    if (term && !recentSearches.includes(term)) {
      setRecentSearches(prev => [term, ...prev.slice(0, 4)]);
    }
  };

  const clearSearch = () => {
    setQuery('');
  };

  const removeRecentSearch = (term: string) => {
    setRecentSearches(prev => prev.filter(s => s !== term));
  };

  return (
    <div className="min-h-screen bg-[#0E0E0E]" data-testid="page-search">
      <Navbar />
      
      <div className="pt-28 pb-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative mb-8">
            <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-6 h-6 text-white/40" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search products, shops, categories..."
              className="w-full pl-14 pr-12 py-5 bg-[#141414] border border-white/10 rounded-2xl text-white text-lg placeholder:text-white/40 focus:outline-none focus:border-[#39FF14]/50 transition-colors"
              data-testid="input-search"
              autoFocus
            />
            {query && (
              <button
                onClick={clearSearch}
                className="absolute right-4 top-1/2 -translate-y-1/2 p-2 text-white/40 hover:text-white transition-colors"
                data-testid="button-clear-search"
              >
                <X className="w-5 h-5" />
              </button>
            )}
          </div>

          {query.length === 0 ? (
            <div className="space-y-10">
              {recentSearches.length > 0 && (
                <div>
                  <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-white/60 mb-4">
                    Recent Searches
                  </h3>
                  <div className="flex flex-wrap gap-3">
                    {recentSearches.map((term) => (
                      <div
                        key={term}
                        className="group flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 rounded-full hover:bg-white/10 transition-colors"
                      >
                        <button
                          onClick={() => handleSearch(term)}
                          className="text-white/80"
                          data-testid={`button-recent-${term.toLowerCase()}`}
                        >
                          {term}
                        </button>
                        <button
                          onClick={() => removeRecentSearch(term)}
                          className="text-white/40 hover:text-white"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div>
                <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-white/60 mb-4 flex items-center gap-2">
                  <TrendingUp className="w-4 h-4" />
                  Trending
                </h3>
                <div className="flex flex-wrap gap-3">
                  {trendingSearches.map((term) => (
                    <button
                      key={term}
                      onClick={() => handleSearch(term)}
                      className="px-4 py-2 bg-[#39FF14]/10 border border-[#39FF14]/30 rounded-full text-[#39FF14] hover:bg-[#39FF14]/20 transition-colors"
                      data-testid={`button-trending-${term.toLowerCase()}`}
                    >
                      {term}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-white/60 mb-6">
                  Popular Products
                </h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                  {allProducts.slice(0, 4).map((product) => (
                    <ProductCard key={product.id} {...product} />
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <div>
              <p className="text-white/60 mb-6">
                {filteredProducts.length} results for "<span className="text-white">{query}</span>"
              </p>
              {filteredProducts.length > 0 ? (
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                  {filteredProducts.map((product) => (
                    <ProductCard key={product.id} {...product} />
                  ))}
                </div>
              ) : (
                <div className="text-center py-16">
                  <p className="text-white/60 text-lg mb-4">No products found</p>
                  <p className="text-white/40">Try searching for something else</p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
      
      <Footer />
    </div>
  );
}
