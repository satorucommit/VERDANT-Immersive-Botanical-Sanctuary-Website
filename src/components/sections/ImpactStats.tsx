"use client";

import { motion, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";

function Counter({ from, to, duration = 2, suffix = "" }: { from: number, to: number, duration?: number, suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [count, setCount] = useState(from);

  useEffect(() => {
    if (inView) {
      let startTime: number;
      const step = (timestamp: number) => {
        if (!startTime) startTime = timestamp;
        const progress = Math.min((timestamp - startTime) / (duration * 1000), 1);
        // easeOutQuart
        const ease = 1 - Math.pow(1 - progress, 4);
        setCount(Math.floor(ease * (to - from) + from));
        if (progress < 1) {
          window.requestAnimationFrame(step);
        } else {
          setCount(to);
        }
      };
      window.requestAnimationFrame(step);
    }
  }, [inView, from, to, duration]);

  return <span ref={ref}>{count.toLocaleString()}{suffix}</span>;
}

export function ImpactStats() {
  const stats = [
    { label: "Plant Species", value: 2400, suffix: "+" },
    { label: "Acres of Garden", value: 200, suffix: "" },
    { label: "Years of Conservation", value: 85, suffix: "" },
    { label: "Master Gardeners", value: 42, suffix: "" },
  ];

  return (
    <section className="w-full py-32 px-6 bg-earth-cream relative z-10 border-t border-forest-900/10">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-12 md:gap-6">
        {stats.map((stat, i) => (
          <div key={i} className="flex flex-col items-center text-center">
            <h3 className="font-display text-5xl md:text-7xl text-forest-900 mb-4">
              <Counter from={0} to={stat.value} suffix={stat.suffix} />
            </h3>
            <p className="font-sans tracking-widest uppercase text-sm text-forest-600">
              {stat.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
