"use client";

import { useAudioStore } from "@/store/audioStore";
import { Volume2, VolumeX } from "lucide-react";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
// Since we don't have an actual audio file, we'll visually represent the audio state for now.
// In a production environment, you would use useSound with an actual audio asset.
// import useSound from "use-sound";

export function AmbientAudio() {
  const { isMuted, toggleMute } = useAudioStore();
  const [mounted, setMounted] = useState(false);

  // Example placeholder for useSound
  // const [play, { stop }] = useSound('/sounds/ambient-nature.mp3', { loop: true, volume: 0.5 });
  // useEffect(() => {
  //   if (!isMuted) play();
  //   else stop();
  // }, [isMuted, play, stop]);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <div className="fixed bottom-8 right-8 z-50">
      <button
        onClick={toggleMute}
        className="w-14 h-14 rounded-full bg-glass-frosted backdrop-blur-md border border-white/20 flex items-center justify-center text-forest-900 hover:bg-white/80 transition-all duration-300 shadow-lg"
        aria-label="Toggle ambient audio"
      >
        {isMuted ? (
          <VolumeX size={24} />
        ) : (
          <div className="flex items-center">
            <Volume2 size={18} className="mr-1" />
            <div className="flex gap-[2px] items-end h-4 ml-1">
              <motion.div animate={{ height: [4, 12, 4] }} transition={{ repeat: Infinity, duration: 1, ease: "easeInOut" }} className="w-[3px] bg-forest-900 rounded-full" />
              <motion.div animate={{ height: [8, 16, 8] }} transition={{ repeat: Infinity, duration: 1.2, ease: "easeInOut", delay: 0.2 }} className="w-[3px] bg-forest-900 rounded-full" />
              <motion.div animate={{ height: [6, 10, 6] }} transition={{ repeat: Infinity, duration: 0.8, ease: "easeInOut", delay: 0.4 }} className="w-[3px] bg-forest-900 rounded-full" />
            </div>
          </div>
        )}
      </button>
    </div>
  );
}
