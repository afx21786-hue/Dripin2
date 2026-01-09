import { Navbar } from '@/components/Navbar';
import { CategorySection } from '@/components/CategorySection';
import { Footer } from '@/components/Footer';

const surplusShops = [
  {
    id: 'shop-clearance-central',
    name: 'Clearance Central',
    description: 'Premium brands at unbeatable prices. Limited stock, unlimited style.',
    logo: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=100&h=100&fit=crop',
    coverImage: 'https://images.unsplash.com/photo-1472851294608-062f824d29cc?w=600&h=300&fit=crop',
    location: 'Chicago',
    rating: 4.6,
    reviewCount: 5678,
    products: [
      { id: 'cc-1', name: 'Designer Hoodie', price: 79, originalPrice: 189, image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=300&h=400&fit=crop', isSale: true, category: 'new' as const },
      { id: 'cc-2', name: 'Premium Sneakers', price: 99, originalPrice: 229, image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=300&h=400&fit=crop', isSale: true, category: 'new' as const },
      { id: 'cc-3', name: 'Leather Jacket', price: 149, originalPrice: 349, image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=300&h=400&fit=crop', isSale: true, category: 'men' as const },
      { id: 'cc-4', name: 'Designer Dress', price: 89, originalPrice: 199, image: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?w=300&h=400&fit=crop', isSale: true, category: 'women' as const },
      { id: 'cc-5', name: 'Kids Collection Set', price: 49, originalPrice: 99, image: 'https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=300&h=400&fit=crop', isSale: true, category: 'kids' as const },
      { id: 'cc-6', name: 'Formal Suit', price: 199, originalPrice: 499, image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=400&fit=crop', isSale: true, category: 'formals' as const },
    ],
  },
  {
    id: 'shop-outlet-express',
    name: 'Outlet Express',
    description: 'Last season favorites at this season prices. Quality never goes out of style.',
    logo: 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=100&h=100&fit=crop',
    coverImage: 'https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?w=600&h=300&fit=crop',
    location: 'Miami',
    rating: 4.5,
    reviewCount: 3421,
    products: [
      { id: 'oe-1', name: 'Vintage Tee Pack', price: 39, originalPrice: 89, image: 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=300&h=400&fit=crop', isSale: true, category: 'new' as const },
      { id: 'oe-2', name: 'Classic Denim', price: 69, originalPrice: 149, image: 'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=300&h=400&fit=crop', isSale: true, category: 'new' as const },
      { id: 'oe-3', name: 'Cargo Shorts', price: 45, originalPrice: 89, image: 'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=300&h=400&fit=crop', isSale: true, category: 'men' as const },
      { id: 'oe-4', name: 'Summer Dress', price: 55, originalPrice: 129, image: 'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=300&h=400&fit=crop', isSale: true, category: 'women' as const },
    ],
  },
  {
    id: 'shop-deal-depot',
    name: 'Deal Depot',
    description: 'Warehouse prices, boutique quality. Your wallet will thank you.',
    logo: 'https://images.unsplash.com/photo-1472851294608-062f824d29cc?w=100&h=100&fit=crop',
    coverImage: 'https://images.unsplash.com/photo-1467043237213-65f2da53396f?w=600&h=300&fit=crop',
    location: 'Dallas',
    rating: 4.7,
    reviewCount: 2890,
    products: [
      { id: 'dd-1', name: 'Accessory Bundle', price: 29, originalPrice: 79, image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=300&h=400&fit=crop', isSale: true, category: 'new' as const },
      { id: 'dd-2', name: 'Watch Collection', price: 149, originalPrice: 399, image: 'https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=300&h=400&fit=crop', isSale: true, category: 'new' as const },
      { id: 'dd-3', name: 'Sunglasses Pack', price: 69, originalPrice: 179, image: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=300&h=400&fit=crop', isSale: true, category: 'men' as const },
    ],
  },
];

export default function Surplus() {
  return (
    <div className="min-h-screen bg-[#0E0E0E]" data-testid="page-surplus">
      <Navbar />
      
      <div className="pt-32 pb-12 relative">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#FF2F92]/10 rounded-full blur-[150px]" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#FF2F92]/20 border border-[#FF2F92]/30 rounded-full mb-6">
            <span className="text-sm font-medium text-[#FF2F92] uppercase tracking-wide">Up to 70% Off</span>
          </div>
          <h1 className="font-display text-5xl sm:text-7xl font-bold text-white mb-4">
            SURPLUS
          </h1>
          <p className="text-xl text-white/60 max-w-2xl">
            Premium brands at unbeatable prices. Limited stock on last season's best pieces.
          </p>
        </div>
      </div>
      
      <CategorySection
        id="surplus"
        title="Surplus Shops"
        description="Grab incredible deals before they're gone."
        shops={surplusShops}
        accentColor="#FF2F92"
      />
      
      <Footer />
    </div>
  );
}
