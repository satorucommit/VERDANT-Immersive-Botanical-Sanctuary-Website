"use client";

import { motion } from "framer-motion";
import Image from "next/image";

function getCurrentSeason() {
  const month = new Date().getMonth();
  if (month >= 2 && month <= 4) return "Spring";
  if (month >= 5 && month <= 7) return "Summer";
  if (month >= 8 && month <= 10) return "Autumn";
  return "Winter";
}

export function SeasonalSpotlight() {
  const season = getCurrentSeason();

  // Fallback content based on season
  const content = {
    Spring: {
      title: "Tulip Valley",
      desc: "A breathtaking explosion of color as millions of tulips bloom across the valley floor.",
      badge: "Spring Festival",
      image: "/tulip_valley.jpg"
    },
    Summer: {
      title: "The Rose Labyrinth",
      desc: "Get lost in the intoxicating fragrance of our heritage rose collection at peak bloom.",
      badge: "Summer Bloom",
      image: "https://images.pexels.com/photos/736230/pexels-photo-736230.jpeg?auto=compress&cs=tinysrgb&w=1600"
    },
    Autumn: {
      title: "Maple Canopy",
      desc: "A stunning display of terracotta, amber, and gold as the maples prepare for winter.",
      badge: "Harvest Festival",
      image: "https://images.pexels.com/photos/33109/fall-autumn-red-season.jpg?auto=compress&cs=tinysrgb&w=1600"
    },
    Winter: {
      title: "The Frost Gardens",
      desc: "Delicate frost structures on evergreens and the quiet beauty of dormant nature.",
      badge: "Winter Lights",
      image: "https://images.pexels.com/photos/289568/pexels-photo-289568.jpeg?auto=compress&cs=tinysrgb&w=1600"
    }
  }[season];

  return (
    <section className="relative w-full h-[80vh] overflow-hidden flex items-center justify-center z-10">
      {/* Background Image with Ken Burns effect */}
      <motion.div 
        animate={{ scale: [1, 1.1] }}
        transition={{ duration: 20, repeat: Infinity, repeatType: "reverse", ease: "linear" }}
        className="absolute inset-0"
      >
        <Image 
          src={content.image}
          alt={content.title}
          fill
          className="object-cover"
        />
      </motion.div>
      
      {/* Overlay */}
      <div className="absolute inset-0 bg-forest-900/40" />

      {/* Content */}
      <div className="relative z-10 text-center flex flex-col items-center px-6 max-w-3xl">
        <span className="px-4 py-1.5 mb-6 rounded-full border border-earth-cream/40 bg-earth-cream/10 backdrop-blur-md text-earth-cream font-sans text-sm tracking-widest uppercase">
          {content.badge}
        </span>
        <h2 className="font-display text-5xl md:text-7xl text-earth-cream mb-6 drop-shadow-lg">
          {content.title}
        </h2>
        <p className="font-sans text-xl text-earth-cream/90 max-w-xl mx-auto drop-shadow-md">
          {content.desc}
        </p>
      </div>
    </section>
  );
}
