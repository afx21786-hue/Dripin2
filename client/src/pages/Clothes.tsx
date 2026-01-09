import { Navbar } from '@/components/Navbar';
import { CategorySection } from '@/components/CategorySection';
import { Footer } from '@/components/Footer';

const clothesShops = [
  {
    id: 'shop-urban-threads',
    name: 'Urban Threads',
    description: 'Premium streetwear essentials crafted for the modern urbanite. Quality fabrics, timeless designs.',
    logo: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=100&h=100&fit=crop',
    coverImage: 'https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?w=600&h=300&fit=crop',
    location: 'New York',
    rating: 4.9,
    reviewCount: 2340,
    products: [
      { id: 'ut-1', name: 'Oversized Graphic Tee', price: 89, image: 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=300&h=400&fit=crop', isNew: true, category: 'new' as const },
      { id: 'ut-2', name: 'Vintage Wash Hoodie', price: 149, originalPrice: 189, image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=300&h=400&fit=crop', isSale: true, category: 'new' as const },
      { id: 'ut-3', name: 'Relaxed Fit Cargo Pants', price: 129, image: 'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=300&h=400&fit=crop', category: 'men' as const },
      { id: 'ut-4', name: 'Cropped Bomber Jacket', price: 199, image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=300&h=400&fit=crop', category: 'women' as const },
      { id: 'ut-5', name: 'Kids Street Hoodie', price: 79, image: 'https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=300&h=400&fit=crop', category: 'kids' as const },
      { id: 'ut-6', name: 'Tailored Blazer', price: 279, image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=400&fit=crop', category: 'formals' as const },
    ],
  },
  {
    id: 'shop-noir-collective',
    name: 'Noir Collective',
    description: 'Dark aesthetics meet luxury craftsmanship. For those who walk in shadows with style.',
    logo: 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=100&h=100&fit=crop',
    coverImage: 'https://images.unsplash.com/photo-1445205170230-053b83016050?w=600&h=300&fit=crop',
    location: 'Tokyo',
    rating: 4.8,
    reviewCount: 1856,
    products: [
      { id: 'nc-1', name: 'Tech Fleece Joggers', price: 119, image: 'https://images.unsplash.com/photo-1552902875-9ac1f9fe0c09?w=300&h=400&fit=crop', isNew: true, category: 'new' as const },
      { id: 'nc-2', name: 'Minimalist Turtleneck', price: 99, image: 'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=300&h=400&fit=crop', category: 'new' as const },
      { id: 'nc-3', name: 'Structured Overshirt', price: 159, image: 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=300&h=400&fit=crop', category: 'men' as const },
      { id: 'nc-4', name: 'Wide Leg Trousers', price: 139, image: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?w=300&h=400&fit=crop', category: 'women' as const },
    ],
  },
  {
    id: 'shop-heritage-co',
    name: 'Heritage Co.',
    description: 'Classic American workwear reimagined for the contemporary wardrobe.',
    logo: 'https://images.unsplash.com/photo-1472851294608-062f824d29cc?w=100&h=100&fit=crop',
    coverImage: 'https://images.unsplash.com/photo-1467043237213-65f2da53396f?w=600&h=300&fit=crop',
    location: 'Los Angeles',
    rating: 4.7,
    reviewCount: 3102,
    products: [
      { id: 'hc-1', name: 'Selvedge Denim Jacket', price: 249, image: 'https://images.unsplash.com/photo-1516257984-b1b4d707412e?w=300&h=400&fit=crop', isNew: true, category: 'new' as const },
      { id: 'hc-2', name: 'Canvas Work Shirt', price: 129, originalPrice: 159, image: 'https://images.unsplash.com/photo-1598033129183-c4f50c736f10?w=300&h=400&fit=crop', isSale: true, category: 'new' as const },
      { id: 'hc-3', name: 'Corduroy Pants', price: 149, image: 'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=300&h=400&fit=crop', category: 'men' as const },
    ],
  },
];

export default function Clothes() {
  return (
    <div className="min-h-screen bg-[#0E0E0E]" data-testid="page-clothes">
      <Navbar />
      
      <div className="pt-32 pb-12 relative">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#39FF14]/10 rounded-full blur-[150px]" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <h1 className="font-display text-5xl sm:text-7xl font-bold text-white mb-4">
            CLOTHES
          </h1>
          <p className="text-xl text-white/60 max-w-2xl">
            Curated streetwear and fashion pieces from the world's most exclusive shops.
          </p>
        </div>
      </div>
      
      <CategorySection
        id="clothes"
        title="All Shops"
        description="Browse our curated collection of premium clothing shops."
        shops={clothesShops}
        accentColor="#39FF14"
      />
      
      <Footer />
    </div>
  );
}
