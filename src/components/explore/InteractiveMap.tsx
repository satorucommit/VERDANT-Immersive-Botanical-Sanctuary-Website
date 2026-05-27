"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

const zones = [
  {
    id: "oak",
    name: "Ancient Oak Grove",
    status: "Full Canopy",
    area: "12 acres",
    desc: "Wander beneath centuries-old oaks whose canopies form a living cathedral. Home to rare mosses, woodland birds, and dappled light that shifts with every hour.",
    image: "/ancient_oak.jpg",
    tag: "Woodland",
  },
  {
    id: "lotus",
    name: "Lotus Ponds",
    status: "Peak Bloom",
    area: "4 acres",
    desc: "Reflective still waters host sacred lotus and water lilies in full bloom. The ponds are at their most spectacular at dawn when mist clings to the surface.",
    image: "/lotus.jpg",
    tag: "Aquatic",
  },
  {
    id: "fern",
    name: "Fern Valley",
    status: "Lush",
    area: "8 acres",
    desc: "A prehistoric corridor of towering ferns and deep shade. The valley floor stays cool year-round, sheltering rare shade-loving flora found nowhere else in the sanctuary.",
    image: "/fern.jpg",
    tag: "Shade Garden",
  },
  {
    id: "tulip",
    name: "Tulip Valley",
    status: "Spring Festival",
    area: "6 acres",
    desc: "A breathtaking explosion of colour as millions of tulips bloom across the valley floor. Best visited in the golden hour when the petals glow like stained glass.",
    image: "/tulip_valley.jpg",
    tag: "Seasonal",
  },
];

export function InteractiveMap() {
  const [active, setActive] = useState(zones[0]);

  return (
    <div className="w-full h-screen flex overflow-hidden bg-earth-cream">

      {/* Left — Zone List */}
      <div className="w-full md:w-[420px] flex-shrink-0 flex flex-col justify-center px-10 md:px-14 gap-3 z-10 bg-earth-cream">
        <p className="font-sans text-xs tracking-[0.2em] uppercase text-forest-600 mb-4">Explore the Sanctuary</p>
        {zones.map((zone, i) => (
          <motion.button
            key={zone.id}
            onClick={() => setActive(zone)}
            className="group text-left w-full"
            whileTap={{ scale: 0.98 }}
          >
            <div className={`flex items-center justify-between px-6 py-5 rounded-2xl border transition-all duration-300 ${
              active.id === zone.id
                ? "bg-forest-900 border-forest-900"
                : "bg-transparent border-forest-900/10 hover:border-forest-900/30"
            }`}>
              <div className="flex items-center gap-4">
                <span className={`font-sans text-xs tabular-nums ${active.id === zone.id ? "text-earth-cream/50" : "text-forest-600/50"}`}>
                  0{i + 1}
                </span>
                <div>
                  <h3 className={`font-display text-xl leading-tight ${active.id === zone.id ? "text-earth-cream" : "text-forest-900"}`}>
                    {zone.name}
                  </h3>
                  <span className={`font-sans text-xs ${active.id === zone.id ? "text-earth-cream/60" : "text-forest-600"}`}>
                    {zone.area}
                  </span>
                </div>
              </div>
              <span className={`text-xs font-sans px-3 py-1 rounded-full border ${
                active.id === zone.id
                  ? "border-earth-cream/20 text-earth-cream/70 bg-earth-cream/10"
                  : "border-forest-900/15 text-forest-700 bg-transparent"
              }`}>
                {zone.status}
              </span>
            </div>
          </motion.button>
        ))}
      </div>

      {/* Right — Image + Detail */}
      <div className="hidden md:flex flex-1 relative overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={active.id}
            initial={{ opacity: 0, scale: 1.04 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.55, ease: "easeInOut" }}
            className="absolute inset-0"
          >
            <Image
              src={active.image}
              alt={active.name}
              fill
              className="object-cover"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-r from-forest-900/30 via-transparent to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-t from-forest-900/80 via-transparent to-transparent" />
          </motion.div>
        </AnimatePresence>

        {/* Detail card bottom */}
        <AnimatePresence mode="wait">
          <motion.div
            key={active.id + "-detail"}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.4, delay: 0.15 }}
            className="absolute bottom-10 left-10 right-10 z-10"
          >
            <span className="inline-block mb-3 px-3 py-1 rounded-full bg-earth-cream/15 backdrop-blur-md border border-earth-cream/20 text-earth-cream font-sans text-xs tracking-widest uppercase">
              {active.tag}
            </span>
            <h2 className="font-display text-4xl text-earth-cream mb-3">{active.name}</h2>
            <p className="font-sans text-earth-cream/75 max-w-lg text-sm leading-relaxed">{active.desc}</p>
          </motion.div>
        </AnimatePresence>
      </div>

    </div>
  );
}
