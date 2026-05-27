"use client";

import Image from "next/image";

export function GardensGrid() {
  return (
    <section className="w-full py-24 px-6 md:px-12 bg-earth-cream relative z-10">
      <div className="max-w-7xl mx-auto">
        <h2 className="font-display text-4xl md:text-5xl text-forest-900 mb-12">Discover the Gardens</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[300px]">
          
          {/* Card 1: Large Span */}
          <div className="relative group overflow-hidden rounded-3xl md:col-span-2 md:row-span-2">
            <Image 
              src="/ancient_oak.jpg" 
              alt="Oak Grove" 
              fill 
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-forest-900/90 via-forest-900/20 to-transparent opacity-80 group-hover:opacity-100 transition-opacity duration-500" />
            <div className="absolute bottom-0 left-0 p-8 flex flex-col justify-end translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
              <h3 className="font-display text-3xl text-earth-cream mb-2">The Ancient Oak Grove</h3>
              <p className="font-sans text-earth-cream/80 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">Wander beneath the centuries-old canopy.</p>
            </div>
          </div>

          {/* Card 2: Top Right */}
          <div className="relative group overflow-hidden rounded-3xl md:col-span-1 md:row-span-1">
            <Image 
              src="/lotus.jpg" 
              alt="Lotus Ponds" 
              fill 
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-forest-900/90 via-forest-900/20 to-transparent opacity-80 group-hover:opacity-100 transition-opacity duration-500" />
            <div className="absolute bottom-0 left-0 p-6 flex flex-col justify-end translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
              <h3 className="font-display text-2xl text-earth-cream mb-1">Lotus Ponds</h3>
              <p className="font-sans text-sm text-earth-cream/80 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">Reflective waters and vibrant blooms.</p>
            </div>
          </div>

          {/* Card 3: Bottom Right */}
          <div className="relative group overflow-hidden rounded-3xl md:col-span-1 md:row-span-1">
            <Image 
              src="/fern.jpg" 
              alt="Fern Valley" 
              fill 
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-forest-900/90 via-forest-900/20 to-transparent opacity-80 group-hover:opacity-100 transition-opacity duration-500" />
            <div className="absolute bottom-0 left-0 p-6 flex flex-col justify-end translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
              <h3 className="font-display text-2xl text-earth-cream mb-1">Fern Valley</h3>
              <p className="font-sans text-sm text-earth-cream/80 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">Prehistoric greens in deep shade.</p>
            </div>
          </div>

          {/* Card 4: Tulip Valley */}
          <div className="relative group overflow-hidden rounded-3xl md:col-span-3 md:row-span-1">
            <Image 
              src="/tulip_valley.jpg" 
              alt="Tulip Valley" 
              fill 
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-forest-900/90 via-forest-900/20 to-transparent opacity-80 group-hover:opacity-100 transition-opacity duration-500" />
            <div className="absolute bottom-0 left-0 p-6 flex flex-col justify-end translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
              <h3 className="font-display text-2xl text-earth-cream mb-1">Tulip Valley</h3>
              <p className="font-sans text-sm text-earth-cream/80 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">A sea of colour in full spring bloom.</p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
