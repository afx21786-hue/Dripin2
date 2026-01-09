import { useLocation } from 'wouter';
import { Navbar } from '@/components/Navbar';
import { Hero } from '@/components/Hero';
import { FeaturedBanner } from '@/components/FeaturedBanner';
import { Footer } from '@/components/Footer';
import { ArrowRight } from 'lucide-react';

const categories = [
  {
    id: 'clothes',
    title: 'Clothes',
    description: 'Curated streetwear and fashion pieces from the world\'s most exclusive shops.',
    image: 'https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?w=600&h=400&fit=crop',
    href: '/clothes',
    accentColor: '#39FF14',
    shopCount: 50,
  },
  {
    id: 'shoes-accessories',
    title: 'Shoes & Accessories',
    description: 'From limited-edition sneakers to premium accessories. Complete your look.',
    image: 'https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=600&h=400&fit=crop',
    href: '/shoes-accessories',
    accentColor: '#00C2A8',
    shopCount: 75,
  },
  {
    id: 'surplus',
    title: 'Surplus',
    description: 'Premium brands at unbeatable prices. Limited stock, unlimited style.',
    image: 'https://images.unsplash.com/photo-1472851294608-062f824d29cc?w=600&h=400&fit=crop',
    href: '/surplus',
    accentColor: '#FF2F92',
    shopCount: 30,
  },
];

function CategoryCard({ id, title, description, image, href, accentColor, shopCount }: typeof categories[0]) {
  const [, setLocation] = useLocation();

  return (
    <div 
      className="group relative overflow-hidden rounded-2xl bg-[#141414] cursor-pointer"
      onClick={() => setLocation(href)}
      data-testid={`card-category-${id}`}
    >
      <div className="aspect-[4/3] overflow-hidden">
        <img 
          src={image} 
          alt={title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0E0E0E] via-[#0E0E0E]/50 to-transparent" />
      </div>
      
      <div 
        className="absolute top-4 right-4 w-24 h-24 rounded-full blur-[60px] opacity-50 transition-opacity duration-300 group-hover:opacity-80"
        style={{ backgroundColor: accentColor }}
      />
      
      <div className="absolute bottom-0 left-0 right-0 p-6">
        <div className="flex items-center gap-2 mb-2">
          <span 
            className="w-2 h-2 rounded-full"
            style={{ backgroundColor: accentColor }}
          />
          <span className="text-xs font-medium uppercase tracking-wide" style={{ color: accentColor }}>
            {shopCount}+ Shops
          </span>
        </div>
        
        <h3 className="font-display text-2xl sm:text-3xl font-bold text-white mb-2 group-hover:text-[#39FF14] transition-colors">
          {title}
        </h3>
        <p className="text-white/60 text-sm mb-4 line-clamp-2">
          {description}
        </p>
        
        <button 
          className="inline-flex items-center gap-2 text-sm font-display font-medium uppercase tracking-wide transition-all duration-300 group-hover:gap-3"
          style={{ color: accentColor }}
          data-testid={`button-explore-${id}`}
        >
          Explore
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <div className="min-h-screen bg-[#0E0E0E]" data-testid="page-home">
      <Navbar />
      <Hero />
      
      <section className="py-20 relative" data-testid="section-categories">
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#39FF14]/10 rounded-full blur-[150px]" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
            <h2 className="font-display text-4xl sm:text-5xl font-bold text-white mb-3">
              Shop by Category
            </h2>
            <p className="text-white/60 max-w-xl">
              Discover curated collections from premium shops around the world.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {categories.map((category) => (
              <CategoryCard key={category.id} {...category} />
            ))}
          </div>
        </div>
      </section>
      
      <FeaturedBanner />
      
      <Footer />
    </div>
  );
}
