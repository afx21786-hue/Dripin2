import { Link } from 'wouter';
import { Instagram, Twitter, Youtube, Send } from 'lucide-react';

export function Footer() {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    shop: [
      { label: 'Clothes', href: '/clothes' },
      { label: 'Shoes', href: '/shoes' },
      { label: 'Accessories', href: '/accessories' },
      { label: 'Surplus', href: '/surplus' },
      { label: 'New Arrivals', href: '/new' },
      { label: 'Sale', href: '/sale' },
    ],
    support: [
      { label: 'Help Center', href: '/help' },
      { label: 'Shipping Info', href: '/shipping' },
      { label: 'Returns', href: '/returns' },
      { label: 'Size Guide', href: '/size-guide' },
      { label: 'Track Order', href: '/track' },
    ],
    company: [
      { label: 'About Us', href: '/about' },
      { label: 'Careers', href: '/careers' },
      { label: 'Press', href: '/press' },
      { label: 'Sustainability', href: '/sustainability' },
    ],
  };

  return (
    <footer className="bg-[#0A0A0A] border-t border-white/10" data-testid="footer">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-16">
          <div className="lg:col-span-2">
            <Link href="/" className="inline-block mb-6">
              <span className="font-display text-3xl font-bold tracking-tight text-white">
                DRIP<span className="text-[#39FF14]">IN</span>
              </span>
            </Link>
            <p className="text-white/50 mb-6 max-w-sm">
              The ultimate destination for curated streetwear and luxury fashion. 
              Where style meets authenticity.
            </p>
            
            <div className="mb-8">
              <h4 className="font-display text-sm font-semibold uppercase tracking-wider text-white mb-4">
                Join the Drip
              </h4>
              <div className="flex gap-2">
                <input 
                  type="email" 
                  placeholder="Enter your email"
                  className="flex-1 px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder:text-white/30 focus:outline-none focus:border-[#39FF14]/50 transition-colors"
                  data-testid="input-newsletter-email"
                />
                <button 
                  className="p-3 bg-[#39FF14] text-black rounded-lg hover:bg-[#39FF14]/90 transition-colors"
                  data-testid="button-newsletter-submit"
                >
                  <Send className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div className="flex gap-4">
              <a 
                href="#" 
                className="p-3 bg-white/5 rounded-full text-white/60 hover:bg-white/10 hover:text-[#39FF14] transition-all"
                data-testid="link-instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a 
                href="#" 
                className="p-3 bg-white/5 rounded-full text-white/60 hover:bg-white/10 hover:text-[#39FF14] transition-all"
                data-testid="link-twitter"
              >
                <Twitter className="w-5 h-5" />
              </a>
              <a 
                href="#" 
                className="p-3 bg-white/5 rounded-full text-white/60 hover:bg-white/10 hover:text-[#39FF14] transition-all"
                data-testid="link-youtube"
              >
                <Youtube className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-display text-sm font-semibold uppercase tracking-wider text-white mb-6">
              Shop
            </h4>
            <ul className="space-y-3">
              {footerLinks.shop.map((link) => (
                <li key={link.href}>
                  <Link 
                    href={link.href}
                    className="text-white/50 hover:text-[#39FF14] transition-colors"
                    data-testid={`link-footer-${link.label.toLowerCase().replace(' ', '-')}`}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display text-sm font-semibold uppercase tracking-wider text-white mb-6">
              Support
            </h4>
            <ul className="space-y-3">
              {footerLinks.support.map((link) => (
                <li key={link.href}>
                  <Link 
                    href={link.href}
                    className="text-white/50 hover:text-[#39FF14] transition-colors"
                    data-testid={`link-footer-${link.label.toLowerCase().replace(' ', '-')}`}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display text-sm font-semibold uppercase tracking-wider text-white mb-6">
              Company
            </h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.href}>
                  <Link 
                    href={link.href}
                    className="text-white/50 hover:text-[#39FF14] transition-colors"
                    data-testid={`link-footer-${link.label.toLowerCase().replace(' ', '-')}`}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-white/30 text-sm">
            © {currentYear} DRIPIN. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm text-white/30">
            <Link href="/privacy" className="hover:text-white/60 transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-white/60 transition-colors">
              Terms of Service
            </Link>
            <Link href="/cookies" className="hover:text-white/60 transition-colors">
              Cookie Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
