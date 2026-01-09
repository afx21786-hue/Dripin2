import { ArrowRight } from 'lucide-react';
import { ShopCard } from './ShopCard';

interface Shop {
  id: string;
  name: string;
  description: string;
  logo: string;
  coverImage: string;
  location: string;
  rating: number;
  reviewCount: number;
  products: Array<{
    id: string;
    name: string;
    price: number;
    originalPrice?: number;
    image: string;
    isNew?: boolean;
    isSale?: boolean;
    category: 'new' | 'men' | 'women' | 'kids' | 'formals';
  }>;
}

interface CategorySectionProps {
  id: string;
  title: string;
  description: string;
  shops: Shop[];
  accentColor?: string;
}

export function CategorySection({ id, title, description, shops, accentColor = '#39FF14' }: CategorySectionProps) {
  return (
    <section className="py-20 relative" data-testid={`section-category-${id}`}>
      <div 
        className="absolute top-0 right-0 w-96 h-96 rounded-full blur-[150px] opacity-20"
        style={{ backgroundColor: accentColor }}
      />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-12">
          <div>
            <h2 className="font-display text-4xl sm:text-5xl font-bold text-white mb-3">
              {title}
            </h2>
            <p className="text-white/60 max-w-xl">
              {description}
            </p>
          </div>
          <button 
            className="group inline-flex items-center gap-2 text-sm font-display font-medium uppercase tracking-wide hover:text-[#39FF14] transition-colors"
            style={{ color: accentColor }}
            data-testid={`button-view-all-${id}`}
          >
            View All
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {shops.map((shop) => (
            <ShopCard key={shop.id} {...shop} />
          ))}
        </div>
      </div>
    </section>
  );
}
