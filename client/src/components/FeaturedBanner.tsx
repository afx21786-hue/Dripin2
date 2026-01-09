import { ArrowRight, Sparkles } from 'lucide-react';
import { useLocation } from 'wouter';
import { useToast } from '@/hooks/use-toast';

export function FeaturedBanner() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();

  const handleShopCollection = () => {
    setLocation('/surplus');
  };

  const handleViewLookbook = () => {
    toast({
      title: "Lookbook",
      description: "Winter collection lookbook coming soon!",
    });
  };

  return (
    <section className="py-20 relative overflow-hidden" data-testid="featured-banner">
      <div className="absolute inset-0 bg-gradient-to-r from-[#39FF14]/10 via-[#00C2A8]/10 to-[#39FF14]/10" />
      <div className="absolute inset-0 noise" />
      
      <div className="absolute top-1/2 left-1/4 w-64 h-64 bg-[#39FF14]/20 rounded-full blur-[100px] animate-pulse" />
      <div className="absolute top-1/2 right-1/4 w-64 h-64 bg-[#00C2A8]/20 rounded-full blur-[100px] animate-pulse" style={{ animationDelay: '1s' }} />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#39FF14]/20 border border-[#39FF14]/30 rounded-full mb-6">
              <Sparkles className="w-4 h-4 text-[#39FF14]" />
              <span className="text-sm font-medium text-[#39FF14] uppercase tracking-wide">Limited Drop</span>
            </div>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-4">
              WINTER COLLECTION
              <br />
              <span className="text-gradient">NOW LIVE</span>
            </h2>
            <p className="text-white/60 text-lg max-w-lg mx-auto lg:mx-0">
              Explore exclusive pieces from 50+ premium shops. 
              First come, first served.
            </p>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <button 
              onClick={handleShopCollection}
              className="group inline-flex items-center gap-3 px-8 py-4 bg-[#39FF14] text-black font-display font-semibold text-sm uppercase tracking-wider rounded-full transition-all duration-300 hover:bg-[#39FF14]/90 hover:scale-105"
              data-testid="button-shop-collection"
            >
              Shop Collection
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </button>
            <button 
              onClick={handleViewLookbook}
              className="group inline-flex items-center gap-3 px-8 py-4 bg-white/5 text-white border border-white/20 font-display font-semibold text-sm uppercase tracking-wider rounded-full transition-all duration-300 hover:bg-white/10 hover:border-white/40"
              data-testid="button-view-lookbook"
            >
              View Lookbook
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
