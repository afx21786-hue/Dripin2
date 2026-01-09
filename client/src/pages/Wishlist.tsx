import { useState } from 'react';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { Heart, ShoppingBag, Trash2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { Link } from 'wouter';

const initialWishlistItems = [
  { id: 'wish-1', name: 'Oversized Graphic Tee', price: 89, image: 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=300&h=400&fit=crop', shop: 'Urban Threads' },
  { id: 'wish-2', name: 'Retro Runner 3000', price: 189, image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=300&h=400&fit=crop', shop: 'Sole Culture' },
  { id: 'wish-3', name: 'Leather Crossbody Bag', price: 189, image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=300&h=400&fit=crop', shop: 'Accessory Vault' },
];

export default function Wishlist() {
  const [items, setItems] = useState(initialWishlistItems);
  const { toast } = useToast();

  const removeItem = (id: string) => {
    const item = items.find(i => i.id === id);
    setItems(prev => prev.filter(i => i.id !== id));
    toast({
      title: "Removed from Wishlist",
      description: `${item?.name} has been removed.`,
    });
  };

  const addToCart = (id: string) => {
    const item = items.find(i => i.id === id);
    toast({
      title: "Added to Cart",
      description: `${item?.name} has been added to your cart.`,
    });
  };

  const addAllToCart = () => {
    toast({
      title: "Added All to Cart",
      description: `${items.length} items have been added to your cart.`,
    });
  };

  return (
    <div className="min-h-screen bg-[#0E0E0E]" data-testid="page-wishlist">
      <Navbar />
      
      <div className="pt-32 pb-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="font-display text-4xl sm:text-5xl font-bold text-white mb-2">
                Wishlist
              </h1>
              <p className="text-white/60">
                {items.length} {items.length === 1 ? 'item' : 'items'} saved
              </p>
            </div>
            {items.length > 0 && (
              <button
                onClick={addAllToCart}
                className="px-6 py-3 bg-[#39FF14] text-black font-display font-semibold text-sm uppercase tracking-wider rounded-full hover:bg-[#39FF14]/90 transition-colors"
                data-testid="button-add-all-to-cart"
              >
                Add All to Cart
              </button>
            )}
          </div>

          {items.length > 0 ? (
            <div className="space-y-4">
              {items.map((item) => (
                <div
                  key={item.id}
                  className="flex gap-4 p-4 bg-[#141414] border border-white/10 rounded-xl hover:border-white/20 transition-colors"
                  data-testid={`wishlist-item-${item.id}`}
                >
                  <div className="w-24 h-32 rounded-lg overflow-hidden bg-[#1a1a1a] flex-shrink-0">
                    <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                  </div>
                  
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="font-display font-semibold text-white text-lg">{item.name}</h3>
                      <p className="text-white/50 text-sm">{item.shop}</p>
                    </div>
                    <p className="font-display font-bold text-white text-xl">${item.price.toFixed(2)}</p>
                  </div>
                  
                  <div className="flex flex-col gap-2">
                    <button
                      onClick={() => addToCart(item.id)}
                      className="p-3 bg-[#39FF14] text-black rounded-lg hover:bg-[#39FF14]/90 transition-colors"
                      data-testid={`button-cart-${item.id}`}
                    >
                      <ShoppingBag className="w-5 h-5" />
                    </button>
                    <button
                      onClick={() => removeItem(item.id)}
                      className="p-3 bg-white/5 text-white/60 rounded-lg hover:bg-white/10 hover:text-white transition-colors"
                      data-testid={`button-remove-${item.id}`}
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-20">
              <div className="w-20 h-20 mx-auto mb-6 bg-white/5 rounded-full flex items-center justify-center">
                <Heart className="w-10 h-10 text-white/30" />
              </div>
              <h2 className="font-display text-2xl font-bold text-white mb-2">Your wishlist is empty</h2>
              <p className="text-white/60 mb-8">Save items you love by clicking the heart icon</p>
              <Link href="/clothes">
                <button className="px-8 py-4 bg-[#39FF14] text-black font-display font-semibold text-sm uppercase tracking-wider rounded-full hover:bg-[#39FF14]/90 transition-colors">
                  Start Shopping
                </button>
              </Link>
            </div>
          )}
        </div>
      </div>
      
      <Footer />
    </div>
  );
}
