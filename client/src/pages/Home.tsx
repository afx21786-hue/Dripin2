import { Navbar } from '@/components/Navbar';
import { Hero } from '@/components/Hero';
import { CategorySection } from '@/components/CategorySection';
import { FeaturedBanner } from '@/components/FeaturedBanner';
import { Footer } from '@/components/Footer';

const mockProducts = {
  clothes: [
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
  ],
  shoes: [
    {
      id: 'shop-sole-culture',
      name: 'Sole Culture',
      description: 'Where sneaker culture meets art. Limited editions and exclusive releases.',
      logo: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=100&h=100&fit=crop',
      coverImage: 'https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=600&h=300&fit=crop',
      location: 'London',
      rating: 4.9,
      reviewCount: 4521,
      products: [
        { id: 'sc-1', name: 'Retro Runner 3000', price: 189, image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=300&h=400&fit=crop', isNew: true, category: 'new' as const },
        { id: 'sc-2', name: 'Air Max Fusion', price: 159, originalPrice: 199, image: 'https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb?w=300&h=400&fit=crop', isSale: true, category: 'new' as const },
        { id: 'sc-3', name: 'Classic High Tops', price: 129, image: 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=300&h=400&fit=crop', category: 'men' as const },
        { id: 'sc-4', name: 'Platform Sneakers', price: 169, image: 'https://images.unsplash.com/photo-1543508282-6319a3e2621f?w=300&h=400&fit=crop', category: 'women' as const },
        { id: 'sc-5', name: 'Kids Velcro Runners', price: 79, image: 'https://images.unsplash.com/photo-1571210059434-edf0dc48e414?w=300&h=400&fit=crop', category: 'kids' as const },
        { id: 'sc-6', name: 'Leather Dress Shoes', price: 299, image: 'https://images.unsplash.com/photo-1614252235316-8c857d38b5f4?w=300&h=400&fit=crop', category: 'formals' as const },
      ],
    },
    {
      id: 'shop-step-forward',
      name: 'Step Forward',
      description: 'Performance meets style. Engineered for athletes, designed for everyone.',
      logo: 'https://images.unsplash.com/photo-1491553895911-0055uj6jf?w=100&h=100&fit=crop',
      coverImage: 'https://images.unsplash.com/photo-1556906781-9a412961c28c?w=600&h=300&fit=crop',
      location: 'Berlin',
      rating: 4.6,
      reviewCount: 2890,
      products: [
        { id: 'sf-1', name: 'Ultra Boost Pro', price: 229, image: 'https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=300&h=400&fit=crop', isNew: true, category: 'new' as const },
        { id: 'sf-2', name: 'Trail Runners', price: 179, image: 'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=300&h=400&fit=crop', category: 'new' as const },
        { id: 'sf-3', name: 'Basketball High', price: 199, image: 'https://images.unsplash.com/photo-1579338559194-a162d19bf842?w=300&h=400&fit=crop', category: 'men' as const },
      ],
    },
    {
      id: 'shop-boot-room',
      name: 'The Boot Room',
      description: 'Premium leather boots and heritage footwear. Built to last generations.',
      logo: 'https://images.unsplash.com/photo-1520639888713-7851133b1ed0?w=100&h=100&fit=crop',
      coverImage: 'https://images.unsplash.com/photo-1449505278894-297fdb3edbc1?w=600&h=300&fit=crop',
      location: 'Milan',
      rating: 4.8,
      reviewCount: 1567,
      products: [
        { id: 'br-1', name: 'Chelsea Boots', price: 349, image: 'https://images.unsplash.com/photo-1638247025967-b4e38f787b76?w=300&h=400&fit=crop', isNew: true, category: 'new' as const },
        { id: 'br-2', name: 'Combat Boots', price: 289, originalPrice: 349, image: 'https://images.unsplash.com/photo-1605812860427-4024433a70fd?w=300&h=400&fit=crop', isSale: true, category: 'new' as const },
      ],
    },
  ],
  accessories: [
    {
      id: 'shop-accessory-vault',
      name: 'Accessory Vault',
      description: 'The finishing touches that define your look. Bags, jewelry, and more.',
      logo: 'https://images.unsplash.com/photo-1523779105320-d1cd346ff52b?w=100&h=100&fit=crop',
      coverImage: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&h=300&fit=crop',
      location: 'Paris',
      rating: 4.9,
      reviewCount: 3456,
      products: [
        { id: 'av-1', name: 'Leather Crossbody Bag', price: 189, image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=300&h=400&fit=crop', isNew: true, category: 'new' as const },
        { id: 'av-2', name: 'Minimalist Watch', price: 299, originalPrice: 399, image: 'https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=300&h=400&fit=crop', isSale: true, category: 'new' as const },
        { id: 'av-3', name: 'Aviator Sunglasses', price: 179, image: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=300&h=400&fit=crop', category: 'men' as const },
        { id: 'av-4', name: 'Statement Necklace', price: 129, image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=300&h=400&fit=crop', category: 'women' as const },
        { id: 'av-5', name: 'Kids Backpack', price: 59, image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=300&h=400&fit=crop', category: 'kids' as const },
        { id: 'av-6', name: 'Silk Tie Set', price: 89, image: 'https://images.unsplash.com/photo-1589756823695-278bc923f962?w=300&h=400&fit=crop', category: 'formals' as const },
      ],
    },
    {
      id: 'shop-hat-society',
      name: 'Hat Society',
      description: 'Crown yourself. Premium headwear for every occasion and style.',
      logo: 'https://images.unsplash.com/photo-1521369909029-2afed882baee?w=100&h=100&fit=crop',
      coverImage: 'https://images.unsplash.com/photo-1514327605112-b887c0e61c0a?w=600&h=300&fit=crop',
      location: 'Seoul',
      rating: 4.7,
      reviewCount: 1234,
      products: [
        { id: 'hs-1', name: 'Snapback Cap', price: 49, image: 'https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=300&h=400&fit=crop', isNew: true, category: 'new' as const },
        { id: 'hs-2', name: 'Bucket Hat', price: 59, image: 'https://images.unsplash.com/photo-1556306535-0f09a537f0a3?w=300&h=400&fit=crop', category: 'new' as const },
        { id: 'hs-3', name: 'Beanie Collection', price: 39, image: 'https://images.unsplash.com/photo-1576871337622-98d48d1cf531?w=300&h=400&fit=crop', category: 'men' as const },
      ],
    },
    {
      id: 'shop-belt-boutique',
      name: 'Belt & Beyond',
      description: 'Handcrafted leather goods and premium belts for the discerning customer.',
      logo: 'https://images.unsplash.com/photo-1594223274512-ad4803739b7c?w=100&h=100&fit=crop',
      coverImage: 'https://images.unsplash.com/photo-1624222247344-550fb60583dc?w=600&h=300&fit=crop',
      location: 'Florence',
      rating: 4.8,
      reviewCount: 890,
      products: [
        { id: 'bb-1', name: 'Italian Leather Belt', price: 149, image: 'https://images.unsplash.com/photo-1594223274512-ad4803739b7c?w=300&h=400&fit=crop', isNew: true, category: 'new' as const },
        { id: 'bb-2', name: 'Woven Elastic Belt', price: 89, originalPrice: 119, image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=300&h=400&fit=crop', isSale: true, category: 'new' as const },
      ],
    },
  ],
};

export default function Home() {
  return (
    <div className="min-h-screen bg-[#0E0E0E]" data-testid="page-home">
      <Navbar />
      <Hero />
      
      <CategorySection
        id="clothes"
        title="Clothes"
        description="Curated streetwear and fashion pieces from the world's most exclusive shops."
        shops={mockProducts.clothes}
        accentColor="#39FF14"
      />
      
      <FeaturedBanner />
      
      <CategorySection
        id="shoes"
        title="Shoes"
        description="From limited-edition sneakers to premium boots. Step into style."
        shops={mockProducts.shoes}
        accentColor="#00C2A8"
      />
      
      <CategorySection
        id="accessories"
        title="Accessories & Surplus"
        description="Complete your look with bags, watches, jewelry, and more."
        shops={mockProducts.accessories}
        accentColor="#C9A24D"
      />
      
      <Footer />
    </div>
  );
}
