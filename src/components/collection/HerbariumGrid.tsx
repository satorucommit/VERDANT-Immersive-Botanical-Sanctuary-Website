"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Masonry from "react-masonry-css";
import Image from "next/image";
import { Plant } from "@/data/plants";

interface HerbariumGridProps {
  initialPlants: Plant[];
}

type FilterType = "All" | Plant["type"];
type SeasonType = "All" | Plant["season"];
type LightType = "All" | Plant["light"];

export function HerbariumGrid({ initialPlants }: HerbariumGridProps) {
  const [filterType, setFilterType] = useState<FilterType>("All");
  const [filterSeason, setFilterSeason] = useState<SeasonType>("All");
  const [filterLight, setFilterLight] = useState<LightType>("All");

  const filteredPlants = useMemo(() => {
    return initialPlants.filter((plant) => {
      const matchType = filterType === "All" || plant.type === filterType;
      const matchSeason = filterSeason === "All" || plant.season === filterSeason;
      const matchLight = filterLight === "All" || plant.light === filterLight;
      return matchType && matchSeason && matchLight;
    });
  }, [initialPlants, filterType, filterSeason, filterLight]);

  const breakpointColumnsObj = {
    default: 3,
    1100: 2,
    700: 1
  };

  const types: FilterType[] = ["All", "Ferns", "Trees", "Perennials", "Aquatic"];
  const seasons: SeasonType[] = ["All", "Spring", "Summer", "Autumn", "Winter"];
  const lights: LightType[] = ["All", "Full Sun", "Partial Shade", "Deep Shade"];

  return (
    <div className="w-full max-w-7xl mx-auto px-6 py-24">
      
      {/* Filters */}
      <div className="flex flex-col md:flex-row gap-8 mb-16">
        
        <div className="flex flex-col gap-3">
          <span className="text-sm font-sans tracking-widest uppercase text-forest-600">Type</span>
          <div className="flex flex-wrap gap-2">
            {types.map(t => (
              <button
                key={`type-${t}`}
                onClick={() => setFilterType(t)}
                className={`px-4 py-2 rounded-full font-sans text-sm transition-all duration-300 border ${
                  filterType === t 
                    ? "bg-forest-900 text-earth-cream border-forest-900" 
                    : "bg-transparent text-forest-800 border-forest-900/20 hover:border-forest-900"
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-3">
          <span className="text-sm font-sans tracking-widest uppercase text-forest-600">Season</span>
          <div className="flex flex-wrap gap-2">
            {seasons.map(s => (
              <button
                key={`season-${s}`}
                onClick={() => setFilterSeason(s)}
                className={`px-4 py-2 rounded-full font-sans text-sm transition-all duration-300 border ${
                  filterSeason === s 
                    ? "bg-forest-900 text-earth-cream border-forest-900" 
                    : "bg-transparent text-forest-800 border-forest-900/20 hover:border-forest-900"
                }`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-3">
          <span className="text-sm font-sans tracking-widest uppercase text-forest-600">Light</span>
          <div className="flex flex-wrap gap-2">
            {lights.map(l => (
              <button
                key={`light-${l}`}
                onClick={() => setFilterLight(l)}
                className={`px-4 py-2 rounded-full font-sans text-sm transition-all duration-300 border ${
                  filterLight === l 
                    ? "bg-forest-900 text-earth-cream border-forest-900" 
                    : "bg-transparent text-forest-800 border-forest-900/20 hover:border-forest-900"
                }`}
              >
                {l}
              </button>
            ))}
          </div>
        </div>

      </div>

      {/* Grid */}
      <Masonry
        breakpointCols={breakpointColumnsObj}
        className="flex w-auto -ml-6"
        columnClassName="pl-6 bg-clip-padding"
      >
        <AnimatePresence>
          {filteredPlants.map((plant) => (
            <motion.div
              layout
              layoutId={`plant-${plant.id}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              key={plant.id}
              className="mb-6 relative group overflow-hidden rounded-3xl cursor-pointer"
            >
              <div className="relative w-full h-[400px] md:h-[500px]">
                <Image 
                  src={plant.imageUrl} 
                  alt={plant.name}
                  fill
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-forest-900/80 via-forest-900/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-500" />
                
                {/* Content */}
                <div className="absolute bottom-0 left-0 right-0 p-6 flex flex-col justify-end translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  <h3 className="font-display text-2xl text-earth-cream mb-1">{plant.name}</h3>
                  <p className="font-accent italic text-earth-cream/80 mb-3">{plant.botanicalName}</p>
                  <div className="flex flex-wrap gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                    <span className="px-3 py-1 text-xs rounded-full bg-moss/80 text-earth-cream backdrop-blur-md">{plant.type}</span>
                    <span className="px-3 py-1 text-xs rounded-full bg-earth-terracotta/80 text-earth-cream backdrop-blur-md">{plant.season}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </Masonry>
      
      {filteredPlants.length === 0 && (
        <div className="py-24 text-center">
          <p className="text-xl font-sans text-forest-800/60">No plants match your current filters.</p>
        </div>
      )}

    </div>
  );
}
