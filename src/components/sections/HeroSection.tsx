"use client";

import { motion } from "framer-motion";
import { ForestCanvas } from "@/components/canvas/ForestCanvas";

const titleText = "VERDANT";

export function HeroSection() {
  return (
    <section className="relative w-full h-screen overflow-hidden flex flex-col items-center justify-center">
      <ForestCanvas />

      {/* Main Content Overlay */}
      <div className="z-10 flex flex-col items-center text-center mt-20">
        <h1 className="font-display text-7xl md:text-9xl text-earth-cream tracking-widest drop-shadow-lg flex">
          {titleText.split("").map((char, index) => (
            <motion.span
              key={index}
              initial={{ opacity: 0, y: 50, filter: "blur(10px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{
                duration: 1.2,
                delay: index * 0.1,
                ease: [0.2, 0.65, 0.3, 0.9],
              }}
            >
              {char}
            </motion.span>
          ))}
        </h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.2, ease: "easeOut" }}
          className="font-sans text-earth-cream/80 text-xl md:text-2xl mt-6 tracking-wide"
        >
          An Immersive Botanical Sanctuary
        </motion.p>
      </div>

      {/* Bottom CTAs */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 1.5, ease: "easeOut" }}
        className="absolute bottom-12 flex flex-col sm:flex-row gap-6 z-10"
      >
        <button className="px-8 py-4 rounded-full bg-glass-frosted backdrop-blur-md border border-white/20 text-forest-900 font-sans font-medium hover:bg-white/80 transition-colors duration-300">
          Plan Your Visit
        </button>
        <button className="px-8 py-4 rounded-full bg-forest-900/40 backdrop-blur-md border border-white/10 text-earth-cream font-sans font-medium hover:bg-forest-900/60 transition-colors duration-300">
          Explore the Gardens
        </button>
      </motion.div>

      {/* Soft Cursor Aura Overlay (CSS tracked) */}
      <div 
        className="fixed top-0 left-0 w-[300px] h-[300px] rounded-full pointer-events-none z-50 mix-blend-soft-light transition-opacity duration-300"
        style={{
          background: "radial-gradient(circle, rgba(255,255,255,0.4) 0%, rgba(255,255,255,0) 70%)",
          transform: "translate(calc(var(--mouse-x) - 150px), calc(var(--mouse-y) - 150px))"
        }}
      />
    </section>
  );
}
