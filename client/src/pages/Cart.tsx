import { useState } from 'react';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { ShoppingBag, Minus, Plus, Trash2, Tag } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { Link } from 'wouter';

const initialCartItems = [
  { id: 'cart-1', name: 'Oversized Graphic Tee', price: 89, image: 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=300&h=400&fit=crop', size: 'L', quantity: 1, shop: 'Urban Threads' },
  { id: 'cart-2', name: 'Retro Runner 3000', price: 189, image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=300&h=400&fit=crop', size: '10', quantity: 1, shop: 'Sole Culture' },
  { id: 'cart-3', name: 'Leather Crossbody Bag', price: 189, image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=300&h=400&fit=crop', size: 'One Size', quantity: 1, shop: 'Accessory Vault' },
];

export default function Cart() {
  const [items, setItems] = useState(initialCartItems);
  const [promoCode, setPromoCode] = useState('');
  const [discount, setDiscount] = useState(0);
  const { toast } = useToast();

  const updateQuantity = (id: string, delta: number) => {
    setItems(prev => prev.map(item => 
      item.id === id 
        ? { ...item, quantity: Math.max(1, item.quantity + delta) }
        : item
    ));
  };

  const removeItem = (id: string) => {
    const item = items.find(i => i.id === id);
    setItems(prev => prev.filter(i => i.id !== id));
    toast({
      title: "Removed from Cart",
      description: `${item?.name} has been removed.`,
    });
  };

  const applyPromo = () => {
    if (promoCode.toUpperCase() === 'DRIP20') {
      setDiscount(20);
      toast({
        title: "Promo Applied!",
        description: "20% discount has been applied to your order.",
      });
    } else {
      toast({
        title: "Invalid Code",
        description: "This promo code is not valid.",
      });
    }
  };

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const discountAmount = (subtotal * discount) / 100;
  const shipping = subtotal > 200 ? 0 : 15;
  const total = subtotal - discountAmount + shipping;

  const handleCheckout = () => {
    toast({
      title: "Proceeding to Checkout",
      description: "Secure checkout coming soon!",
    });
  };

  return (
    <div className="min-h-screen bg-[#0E0E0E]" data-testid="page-cart">
      <Navbar />
      
      <div className="pt-32 pb-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="font-display text-4xl sm:text-5xl font-bold text-white mb-8">
            Shopping Cart
          </h1>

          {items.length > 0 ? (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2 space-y-4">
                {items.map((item) => (
                  <div
                    key={item.id}
                    className="flex gap-4 p-4 bg-[#141414] border border-white/10 rounded-xl"
                    data-testid={`cart-item-${item.id}`}
                  >
                    <div className="w-24 h-32 rounded-lg overflow-hidden bg-[#1a1a1a] flex-shrink-0">
                      <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                    </div>
                    
                    <div className="flex-1">
                      <div className="flex justify-between">
                        <div>
                          <h3 className="font-display font-semibold text-white">{item.name}</h3>
                          <p className="text-white/50 text-sm">{item.shop}</p>
                          <p className="text-white/50 text-sm">Size: {item.size}</p>
                        </div>
                        <button
                          onClick={() => removeItem(item.id)}
                          className="p-2 text-white/40 hover:text-white transition-colors h-fit"
                          data-testid={`button-remove-${item.id}`}
                        >
                          <Trash2 className="w-5 h-5" />
                        </button>
                      </div>
                      
                      <div className="flex items-center justify-between mt-4">
                        <div className="flex items-center gap-3">
                          <button
                            onClick={() => updateQuantity(item.id, -1)}
                            className="w-8 h-8 bg-white/5 rounded-lg flex items-center justify-center text-white hover:bg-white/10 transition-colors"
                            data-testid={`button-minus-${item.id}`}
                          >
                            <Minus className="w-4 h-4" />
                          </button>
                          <span className="w-8 text-center text-white font-medium">{item.quantity}</span>
                          <button
                            onClick={() => updateQuantity(item.id, 1)}
                            className="w-8 h-8 bg-white/5 rounded-lg flex items-center justify-center text-white hover:bg-white/10 transition-colors"
                            data-testid={`button-plus-${item.id}`}
                          >
                            <Plus className="w-4 h-4" />
                          </button>
                        </div>
                        <p className="font-display font-bold text-white text-lg">
                          ${(item.price * item.quantity).toFixed(2)}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="lg:col-span-1">
                <div className="bg-[#141414] border border-white/10 rounded-xl p-6 sticky top-28">
                  <h2 className="font-display text-xl font-bold text-white mb-6">Order Summary</h2>
                  
                  <div className="space-y-4 mb-6">
                    <div className="flex justify-between text-white/60">
                      <span>Subtotal</span>
                      <span>${subtotal.toFixed(2)}</span>
                    </div>
                    {discount > 0 && (
                      <div className="flex justify-between text-[#39FF14]">
                        <span>Discount ({discount}%)</span>
                        <span>-${discountAmount.toFixed(2)}</span>
                      </div>
                    )}
                    <div className="flex justify-between text-white/60">
                      <span>Shipping</span>
                      <span>{shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`}</span>
                    </div>
                    {shipping > 0 && (
                      <p className="text-xs text-white/40">Free shipping on orders over $200</p>
                    )}
                    <div className="pt-4 border-t border-white/10 flex justify-between">
                      <span className="font-display font-bold text-white text-lg">Total</span>
                      <span className="font-display font-bold text-white text-lg">${total.toFixed(2)}</span>
                    </div>
                  </div>

                  <div className="mb-6">
                    <div className="flex gap-2">
                      <div className="relative flex-1">
                        <Tag className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
                        <input
                          type="text"
                          value={promoCode}
                          onChange={(e) => setPromoCode(e.target.value)}
                          placeholder="Promo code"
                          className="w-full pl-10 pr-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder:text-white/40 focus:outline-none focus:border-[#39FF14]/50 transition-colors text-sm"
                          data-testid="input-promo"
                        />
                      </div>
                      <button
                        onClick={applyPromo}
                        className="px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white font-medium hover:bg-white/10 transition-colors text-sm"
                        data-testid="button-apply-promo"
                      >
                        Apply
                      </button>
                    </div>
                    <p className="text-xs text-white/40 mt-2">Try: DRIP20</p>
                  </div>

                  <button
                    onClick={handleCheckout}
                    className="w-full py-4 bg-[#39FF14] text-black font-display font-semibold text-sm uppercase tracking-wider rounded-xl hover:bg-[#39FF14]/90 transition-colors"
                    data-testid="button-checkout"
                  >
                    Checkout
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div className="text-center py-20">
              <div className="w-20 h-20 mx-auto mb-6 bg-white/5 rounded-full flex items-center justify-center">
                <ShoppingBag className="w-10 h-10 text-white/30" />
              </div>
              <h2 className="font-display text-2xl font-bold text-white mb-2">Your cart is empty</h2>
              <p className="text-white/60 mb-8">Add some items to get started</p>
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
