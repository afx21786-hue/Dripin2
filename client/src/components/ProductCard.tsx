import { Heart, ShoppingBag } from 'lucide-react';
import { useState } from 'react';
import { useToast } from '@/hooks/use-toast';

interface ProductCardProps {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  isNew?: boolean;
  isSale?: boolean;
}

export function ProductCard({ id, name, price, originalPrice, image, isNew, isSale }: ProductCardProps) {
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const { toast } = useToast();

  const discount = originalPrice ? Math.round((1 - price / originalPrice) * 100) : 0;

  const handleWishlist = () => {
    setIsWishlisted(!isWishlisted);
    toast({
      title: isWishlisted ? "Removed from Wishlist" : "Added to Wishlist",
      description: isWishlisted ? `${name} removed from your wishlist.` : `${name} added to your wishlist.`,
    });
  };

  const handleAddToCart = () => {
    toast({
      title: "Added to Cart",
      description: `${name} has been added to your cart.`,
    });
  };

  return (
    <div 
      className="group relative"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      data-testid={`card-product-${id}`}
    >
      <div className="relative aspect-[3/4] overflow-hidden rounded-lg bg-[#141414]">
        <img 
          src={image} 
          alt={name}
          className={`w-full h-full object-cover transition-transform duration-500 ${isHovered ? 'scale-110' : 'scale-100'}`}
        />
        
        <div className="absolute top-3 left-3 flex flex-col gap-2">
          {isNew && (
            <span className="px-2 py-1 bg-[#39FF14] text-black text-xs font-bold uppercase tracking-wide rounded">
              New
            </span>
          )}
          {isSale && (
            <span className="px-2 py-1 bg-[#FF2F92] text-white text-xs font-bold uppercase tracking-wide rounded">
              -{discount}%
            </span>
          )}
        </div>

        <button
          onClick={handleWishlist}
          className={`absolute top-3 right-3 p-2 rounded-full transition-all duration-300 ${
            isWishlisted 
              ? 'bg-[#FF2F92] text-white' 
              : 'bg-black/50 text-white/80 hover:bg-black/70 hover:text-white'
          }`}
          data-testid={`button-wishlist-${id}`}
        >
          <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-current' : ''}`} />
        </button>

        <div className={`absolute bottom-0 left-0 right-0 p-3 transition-all duration-300 ${
          isHovered ? 'translate-y-0 opacity-100' : 'translate-y-full opacity-0'
        }`}>
          <button 
            onClick={handleAddToCart}
            className="w-full py-3 bg-[#39FF14] text-black font-display font-semibold text-sm uppercase tracking-wide rounded-lg flex items-center justify-center gap-2 hover:bg-[#39FF14]/90 transition-colors"
            data-testid={`button-add-cart-${id}`}
          >
            <ShoppingBag className="w-4 h-4" />
            Add to Cart
          </button>
        </div>
      </div>

      <div className="mt-3">
        <h3 className="font-medium text-white text-sm line-clamp-2" data-testid={`text-product-name-${id}`}>
          {name}
        </h3>
        <div className="flex items-center gap-2 mt-1">
          <span className="font-display font-semibold text-white" data-testid={`text-product-price-${id}`}>
            ${price.toFixed(2)}
          </span>
          {originalPrice && (
            <span className="text-sm text-white/40 line-through">
              ${originalPrice.toFixed(2)}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
