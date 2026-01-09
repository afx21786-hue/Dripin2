import { useState } from 'react';
import { Link, useLocation } from 'wouter';
import { Search, ShoppingBag, User, Menu, X, Heart } from 'lucide-react';

export function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [location] = useLocation();
  
  const navLinks = [
    { href: '/', label: 'Home' },
    { href: '/clothes', label: 'Clothes' },
    { href: '/shoes-accessories', label: 'Shoes & Accessories' },
    { href: '/surplus', label: 'Surplus' },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass border-b border-white/10" data-testid="navbar">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <Link href="/" className="flex items-center gap-2" data-testid="link-home">
            <span className="font-display text-3xl font-bold tracking-tight text-white">
              DRIP<span className="text-[#39FF14]">IN</span>
            </span>
          </Link>

          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`font-display text-sm font-medium tracking-wide uppercase transition-all duration-300 hover:text-[#39FF14] ${
                  location === link.href ? 'text-[#39FF14]' : 'text-white/80'
                }`}
                data-testid={`link-${link.label.toLowerCase().replace(/ & /g, '-')}`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-4">
            <Link 
              href="/search"
              className={`p-2 transition-colors ${location === '/search' ? 'text-[#39FF14]' : 'text-white/80 hover:text-[#39FF14]'}`}
              data-testid="button-search"
            >
              <Search className="w-5 h-5" />
            </Link>
            <Link 
              href="/wishlist"
              className={`p-2 transition-colors hidden sm:block ${location === '/wishlist' ? 'text-[#39FF14]' : 'text-white/80 hover:text-[#39FF14]'}`}
              data-testid="button-wishlist"
            >
              <Heart className="w-5 h-5" />
            </Link>
            <Link 
              href="/account"
              className={`p-2 transition-colors hidden sm:block ${location === '/account' ? 'text-[#39FF14]' : 'text-white/80 hover:text-[#39FF14]'}`}
              data-testid="button-account"
            >
              <User className="w-5 h-5" />
            </Link>
            <Link 
              href="/cart"
              className={`relative p-2 transition-colors ${location === '/cart' ? 'text-[#39FF14]' : 'text-white/80 hover:text-[#39FF14]'}`}
              data-testid="button-cart"
            >
              <ShoppingBag className="w-5 h-5" />
              <span className="absolute -top-1 -right-1 w-5 h-5 bg-[#39FF14] text-black text-xs font-bold rounded-full flex items-center justify-center">
                3
              </span>
            </Link>
            <button 
              className="lg:hidden p-2 text-white/80 hover:text-[#39FF14] transition-colors"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              data-testid="button-menu"
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {isMenuOpen && (
        <div className="lg:hidden glass-light border-t border-white/10 animate-in slide-in-from-top-2 duration-200">
          <div className="px-4 py-6 space-y-4">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`block font-display text-lg font-medium tracking-wide uppercase transition-all duration-300 hover:text-[#39FF14] ${
                  location === link.href ? 'text-[#39FF14]' : 'text-white/80'
                }`}
                onClick={() => setIsMenuOpen(false)}
                data-testid={`link-mobile-${link.label.toLowerCase().replace(/ & /g, '-')}`}
              >
                {link.label}
              </Link>
            ))}
            <div className="pt-4 border-t border-white/10 flex gap-4">
              <Link href="/wishlist" onClick={() => setIsMenuOpen(false)} className="text-white/80 hover:text-[#39FF14]">
                <Heart className="w-5 h-5" />
              </Link>
              <Link href="/account" onClick={() => setIsMenuOpen(false)} className="text-white/80 hover:text-[#39FF14]">
                <User className="w-5 h-5" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
