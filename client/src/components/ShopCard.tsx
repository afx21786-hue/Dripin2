import { useState } from 'react';
import { ArrowRight, MapPin, Star, ExternalLink } from 'lucide-react';
import { ProductCard } from './ProductCard';

interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  isNew?: boolean;
  isSale?: boolean;
  category: 'new' | 'men' | 'women' | 'kids' | 'formals';
}

interface ShopCardProps {
  id: string;
  name: string;
  description: string;
  logo: string;
  coverImage: string;
  location: string;
  rating: number;
  reviewCount: number;
  products: Product[];
}

const categories = [
  { id: 'new', label: 'New' },
  { id: 'men', label: 'Men' },
  { id: 'women', label: 'Women' },
  { id: 'kids', label: 'Kids' },
  { id: 'formals', label: 'Formals' },
] as const;

export function ShopCard({ id, name, description, logo, coverImage, location, rating, reviewCount, products }: ShopCardProps) {
  const [activeCategory, setActiveCategory] = useState<string>('new');
  const [isExpanded, setIsExpanded] = useState(false);

  const filteredProducts = products.filter(p => p.category === activeCategory);

  return (
    <div 
      className="group relative bg-[#0E0E0E] border border-white/10 rounded-2xl overflow-hidden transition-all duration-500 hover:border-[#39FF14]/30"
      data-testid={`card-shop-${id}`}
    >
      <div className="relative h-48 overflow-hidden">
        <img 
          src={coverImage} 
          alt={name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0E0E0E] via-[#0E0E0E]/50 to-transparent" />
        
        <div className="absolute top-4 right-4">
          <button 
            className="p-2 bg-black/50 backdrop-blur-sm rounded-full text-white/80 hover:text-[#39FF14] transition-colors"
            data-testid={`button-visit-shop-${id}`}
          >
            <ExternalLink className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="relative px-6 pb-6">
        <div className="flex items-start gap-4 -mt-10 mb-4">
          <div className="w-20 h-20 rounded-xl bg-[#141414] border-2 border-[#0E0E0E] overflow-hidden flex-shrink-0 shadow-xl">
            <img src={logo} alt={name} className="w-full h-full object-cover" />
          </div>
          <div className="pt-12">
            <h3 className="font-display text-xl font-bold text-white" data-testid={`text-shop-name-${id}`}>
              {name}
            </h3>
            <div className="flex items-center gap-3 mt-1 text-sm text-white/50">
              <div className="flex items-center gap-1">
                <MapPin className="w-3 h-3" />
                {location}
              </div>
              <div className="flex items-center gap-1">
                <Star className="w-3 h-3 fill-[#C9A24D] text-[#C9A24D]" />
                {rating} ({reviewCount})
              </div>
            </div>
          </div>
        </div>

        <p className="text-sm text-white/60 mb-4 line-clamp-2">
          {description}
        </p>

        <div className="flex gap-2 overflow-x-auto scrollbar-hide mb-4 pb-1">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-4 py-2 rounded-full text-xs font-medium uppercase tracking-wide whitespace-nowrap transition-all duration-300 ${
                activeCategory === cat.id
                  ? 'bg-[#39FF14] text-black'
                  : 'bg-white/5 text-white/60 hover:bg-white/10 hover:text-white'
              }`}
              data-testid={`button-category-${cat.id}-${id}`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <div className={`grid grid-cols-2 gap-3 overflow-hidden transition-all duration-500 ${
          isExpanded ? 'max-h-[1000px]' : 'max-h-[280px]'
        }`}>
          {filteredProducts.slice(0, isExpanded ? undefined : 2).map((product) => (
            <ProductCard key={product.id} {...product} />
          ))}
        </div>

        {filteredProducts.length > 2 && (
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="w-full mt-4 py-3 border border-white/10 rounded-lg font-display text-sm font-medium text-white/80 uppercase tracking-wide flex items-center justify-center gap-2 hover:bg-white/5 hover:border-white/20 transition-all"
            data-testid={`button-expand-${id}`}
          >
            {isExpanded ? 'Show Less' : `View All ${filteredProducts.length} Products`}
            <ArrowRight className={`w-4 h-4 transition-transform ${isExpanded ? 'rotate-90' : ''}`} />
          </button>
        )}
      </div>
    </div>
  );
}
