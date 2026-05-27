import Link from "next/link";
import { Leaf, MapPin } from "lucide-react";

export function Footer() {
  return (
    <footer className="w-full bg-forest-900 text-earth-cream py-16 px-6 md:px-12 relative z-20 mt-auto">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 border-b border-earth-cream/20 pb-12">
        
        {/* Brand */}
        <div className="md:col-span-1 flex flex-col gap-4">
          <Link href="/" className="font-display text-3xl tracking-widest flex items-center gap-2">
            VERDANT
          </Link>
          <p className="font-sans text-sm text-earth-cream/70 max-w-xs">
            A 200-acre immersive botanical sanctuary dedicated to conservation, education, and the serene beauty of the natural world.
          </p>
        </div>

        {/* Explore Links */}
        <div className="flex flex-col gap-4">
          <h4 className="font-sans tracking-widest uppercase text-sm font-semibold opacity-90">Explore</h4>
          <Link href="/explore" className="font-sans text-earth-cream/70 hover:text-earth-cream transition-colors text-sm">Interactive Map</Link>
          <Link href="/collection" className="font-sans text-earth-cream/70 hover:text-earth-cream transition-colors text-sm">Digital Herbarium</Link>
          <Link href="/visit" className="font-sans text-earth-cream/70 hover:text-earth-cream transition-colors text-sm">Book a Visit</Link>
          <Link href="#" className="font-sans text-earth-cream/70 hover:text-earth-cream transition-colors text-sm">Current Exhibitions</Link>
        </div>

        {/* Contact info */}
        <div className="flex flex-col gap-4">
          <h4 className="font-sans tracking-widest uppercase text-sm font-semibold opacity-90">Visit Us</h4>
          <div className="flex items-start gap-2 text-earth-cream/70 text-sm">
            <MapPin size={16} className="mt-0.5 flex-shrink-0" />
            <p>1240 Botanical Way<br/>Emerald Valley, CA 90210</p>
          </div>
          <p className="font-sans text-earth-cream/70 text-sm mt-2">
            Open Daily: 9am - Sunset
          </p>
        </div>

        {/* Newsletter */}
        <div className="flex flex-col gap-4">
          <h4 className="font-sans tracking-widest uppercase text-sm font-semibold opacity-90">The Canopy Newsletter</h4>
          <p className="font-sans text-sm text-earth-cream/70">Receive seasonal blooming guides and sanctuary news.</p>
          <div className="flex mt-2">
            <input 
              type="email" 
              placeholder="Email address" 
              className="bg-earth-cream/10 border border-earth-cream/20 rounded-l-full px-4 py-2 text-sm outline-none focus:border-earth-cream/50 transition-colors w-full placeholder:text-earth-cream/40"
            />
            <button className="bg-earth-cream text-forest-900 px-4 py-2 rounded-r-full text-sm font-medium hover:bg-earth-cream/90 transition-colors">
              Subscribe
            </button>
          </div>
        </div>

      </div>

      {/* Bottom Bar */}
      <div className="max-w-7xl mx-auto pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="font-sans text-xs text-earth-cream/50 flex flex-col sm:flex-row sm:items-center gap-1">
          <span>© {new Date().getFullYear()} Verdant Botanical Sanctuary. All rights reserved.</span>
          <span className="hidden sm:inline">•</span>
          <span className="font-medium text-earth-terracotta/90">Made with ❤️ by VED</span>
        </p>
        <div className="flex gap-4 text-earth-cream/50">
          <Link href="#" className="hover:text-earth-cream transition-colors"><Leaf size={18} /></Link>
          <Link href="#" className="hover:text-earth-cream transition-colors"><MapPin size={18} /></Link>
        </div>
      </div>
    </footer>
  );
}
