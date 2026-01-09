import { ArrowRight, Play } from 'lucide-react';
import { useLocation } from 'wouter';
import { useToast } from '@/hooks/use-toast';
import heroImage from '@assets/generated_images/streetwear_fashion_hero_image.png';

export function Hero() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();

  const handleShopNow = () => {
    setLocation('/clothes');
  };

  const handleWatchLookbook = () => {
    toast({
      title: "Lookbook",
      description: "Video lookbook coming soon!",
    });
  };

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden noise" data-testid="hero-section">
      <div className="absolute inset-0 z-0">
        <img 
          src={heroImage} 
          alt="Fashion editorial" 
          className="w-full h-full object-cover opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0E0E0E] via-[#0E0E0E]/80 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0E0E0E] via-transparent to-transparent" />
      </div>

      <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-[#39FF14]/10 rounded-full blur-[100px] animate-pulse-glow" />
      <div className="absolute bottom-1/4 left-1/4 w-72 h-72 bg-[#00C2A8]/10 rounded-full blur-[80px]" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 rounded-full mb-8 backdrop-blur-sm">
            <span className="w-2 h-2 bg-[#39FF14] rounded-full animate-pulse" />
            <span className="text-sm font-medium text-white/80 tracking-wide uppercase">New Drop Live</span>
          </div>

          <h1 className="font-display text-5xl sm:text-7xl lg:text-8xl font-bold leading-[0.9] mb-6">
            <span className="text-white">REDEFINE</span>
            <br />
            <span className="text-gradient">YOUR STYLE</span>
          </h1>

          <p className="text-lg sm:text-xl text-white/60 max-w-xl mb-10 leading-relaxed">
            Discover curated collections from the world's most exclusive streetwear shops. 
            Where luxury meets the streets.
          </p>

          <div className="flex flex-wrap gap-4">
            <button 
              onClick={handleShopNow}
              className="group inline-flex items-center gap-3 px-8 py-4 bg-[#39FF14] text-black font-display font-semibold text-sm uppercase tracking-wider rounded-full transition-all duration-300 hover:bg-[#39FF14]/90 hover:scale-105 glow-accent"
              data-testid="button-shop-now"
            >
              Shop Now
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </button>
            <button 
              onClick={handleWatchLookbook}
              className="group inline-flex items-center gap-3 px-8 py-4 bg-white/5 text-white border border-white/20 font-display font-semibold text-sm uppercase tracking-wider rounded-full transition-all duration-300 hover:bg-white/10 hover:border-white/40 backdrop-blur-sm"
              data-testid="button-watch-lookbook"
            >
              <Play className="w-4 h-4" />
              Watch Lookbook
            </button>
          </div>

          <div className="flex items-center gap-8 mt-16 pt-8 border-t border-white/10">
            <div>
              <div className="font-display text-3xl font-bold text-white">500+</div>
              <div className="text-sm text-white/50 uppercase tracking-wide">Exclusive Shops</div>
            </div>
            <div className="w-px h-12 bg-white/10" />
            <div>
              <div className="font-display text-3xl font-bold text-white">10K+</div>
              <div className="text-sm text-white/50 uppercase tracking-wide">Products</div>
            </div>
            <div className="w-px h-12 bg-white/10" />
            <div>
              <div className="font-display text-3xl font-bold text-white">50+</div>
              <div className="text-sm text-white/50 uppercase tracking-wide">Countries</div>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
        <span className="text-xs text-white/40 uppercase tracking-widest">Scroll</span>
        <div className="w-px h-8 bg-gradient-to-b from-white/40 to-transparent" />
      </div>
    </section>
  );
}
