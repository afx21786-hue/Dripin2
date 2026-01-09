import { useState } from 'react';
import { Navbar } from '@/components/Navbar';
import { CategorySection } from '@/components/CategorySection';
import { Footer } from '@/components/Footer';

const shoesShops = [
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
];

const accessoriesShops = [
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
];

export default function ShoesAccessories() {
  const [activeTab, setActiveTab] = useState<'shoes' | 'accessories'>('shoes');

  return (
    <div className="min-h-screen bg-[#0E0E0E]" data-testid="page-shoes-accessories">
      <Navbar />
      
      <div className="pt-32 pb-12 relative">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#00C2A8]/10 rounded-full blur-[150px]" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <h1 className="font-display text-5xl sm:text-7xl font-bold text-white mb-4">
            SHOES & ACCESSORIES
          </h1>
          <p className="text-xl text-white/60 max-w-2xl mb-8">
            From limited-edition sneakers to premium accessories. Complete your look.
          </p>
          
          <div className="flex gap-4">
            <button
              onClick={() => setActiveTab('shoes')}
              className={`px-8 py-3 rounded-full font-display font-semibold text-sm uppercase tracking-wider transition-all duration-300 ${
                activeTab === 'shoes'
                  ? 'bg-[#00C2A8] text-black'
                  : 'bg-white/5 text-white/60 hover:bg-white/10 hover:text-white border border-white/10'
              }`}
              data-testid="button-tab-shoes"
            >
              Shoes
            </button>
            <button
              onClick={() => setActiveTab('accessories')}
              className={`px-8 py-3 rounded-full font-display font-semibold text-sm uppercase tracking-wider transition-all duration-300 ${
                activeTab === 'accessories'
                  ? 'bg-[#00C2A8] text-black'
                  : 'bg-white/5 text-white/60 hover:bg-white/10 hover:text-white border border-white/10'
              }`}
              data-testid="button-tab-accessories"
            >
              Accessories
            </button>
          </div>
        </div>
      </div>
      
      {activeTab === 'shoes' ? (
        <CategorySection
          id="shoes"
          title="Shoe Shops"
          description="From limited-edition sneakers to premium boots. Step into style."
          shops={shoesShops}
          accentColor="#00C2A8"
        />
      ) : (
        <CategorySection
          id="accessories"
          title="Accessory Shops"
          description="The finishing touches that define your look."
          shops={accessoriesShops}
          accentColor="#00C2A8"
        />
      )}
      
      <Footer />
    </div>
  );
}
