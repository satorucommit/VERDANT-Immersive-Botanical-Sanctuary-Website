"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { useUIStore } from "@/store/uiStore";
import { SanctuaryConditions } from "@/components/ui/SanctuaryConditions";

export function Navigation() {
  const pathname = usePathname();
  const { isNavOpen, toggleNav, closeNav } = useUIStore();

  const links = [
    { label: "Home", href: "/" },
    { label: "Explore", href: "/explore" },
    { label: "Collection", href: "/collection" },
    { label: "Visit", href: "/visit" },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 p-6 pointer-events-none">
      <div className="max-w-7xl mx-auto flex justify-between items-center pointer-events-auto">
        <Link href="/" onClick={closeNav} className="font-display text-2xl tracking-widest text-forest-900 mix-blend-difference drop-shadow-sm">
          VERDANT
        </Link>
        
        {/* Desktop Nav */}
        <div className="hidden md:flex flex-1 justify-center gap-8 px-8 py-3 mx-6 rounded-full bg-glass-frosted backdrop-blur-md border border-white/20 shadow-sm max-w-fit">
          {links.map((link) => (
            <Link 
              key={link.href} 
              href={link.href}
              className={`font-sans text-sm tracking-wider uppercase transition-colors duration-300 ${
                pathname === link.href ? "text-forest-900 font-medium" : "text-forest-800/70 hover:text-forest-900"
              }`}
            >
              {link.label}
              {pathname === link.href && (
                <motion.div 
                  layoutId="navIndicator"
                  className="h-0.5 w-full bg-forest-900 mt-1 rounded-full" 
                />
              )}
            </Link>
          ))}
        </div>

        <div className="hidden md:flex justify-end">
          <SanctuaryConditions />
        </div>

        {/* Mobile Toggle */}
        <button 
          onClick={toggleNav}
          className="md:hidden w-12 h-12 rounded-full bg-glass-frosted backdrop-blur-md border border-white/20 flex flex-col justify-center items-center gap-1.5"
        >
          <div className={`w-5 h-0.5 bg-forest-900 transition-all duration-300 ${isNavOpen ? 'rotate-45 translate-y-2' : ''}`} />
          <div className={`w-5 h-0.5 bg-forest-900 transition-all duration-300 ${isNavOpen ? 'opacity-0' : ''}`} />
          <div className={`w-5 h-0.5 bg-forest-900 transition-all duration-300 ${isNavOpen ? '-rotate-45 -translate-y-2' : ''}`} />
        </button>
      </div>

      {/* Mobile Menu */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: isNavOpen ? 1 : 0, y: isNavOpen ? 0 : -20 }}
        className={`absolute top-24 right-6 w-64 bg-glass-frosted backdrop-blur-xl border border-white/20 p-6 rounded-3xl pointer-events-auto transition-all ${isNavOpen ? 'block' : 'hidden'}`}
      >
        <div className="flex flex-col gap-6">
          {links.map((link) => (
            <Link 
              key={link.href} 
              href={link.href}
              onClick={closeNav}
              className={`font-sans text-lg tracking-wider transition-colors duration-300 ${
                pathname === link.href ? "text-forest-900 font-medium" : "text-forest-800/70"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </div>
      </motion.div>
    </nav>
  );
}
