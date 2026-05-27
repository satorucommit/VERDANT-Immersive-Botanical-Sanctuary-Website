"use client";

import { useEffect, useState } from "react";
import { CloudRain, Sun, Moon } from "lucide-react";

export function SanctuaryConditions() {
  const [time, setTime] = useState<Date | null>(null);

  useEffect(() => {
    setTime(new Date());
    const interval = setInterval(() => setTime(new Date()), 60000);
    return () => clearInterval(interval);
  }, []);

  if (!time) return null;

  const hour = time.getHours();
  const isNight = hour < 6 || hour >= 19;
  
  // Mock conditions based on time
  const Icon = isNight ? Moon : (hour % 2 === 0 ? Sun : CloudRain);
  const temp = isNight ? 58 : 72;
  const status = isNight ? "Sanctuary is currently resting." : "Perfect conditions for a stroll.";

  return (
    <div className="flex items-center gap-3 bg-glass-frosted backdrop-blur-md border border-white/20 px-4 py-2 rounded-full shadow-sm text-forest-900 font-sans text-xs tracking-wider uppercase">
      <Icon size={14} className="text-forest-600" />
      <div className="flex items-center gap-2">
        <span className="font-medium">{temp}°F</span>
        <span className="opacity-40">|</span>
        <span>{time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
      </div>
      <span className="hidden lg:inline-block border-l border-forest-900/20 pl-3 ml-1 opacity-70">
        {status}
      </span>
    </div>
  );
}
