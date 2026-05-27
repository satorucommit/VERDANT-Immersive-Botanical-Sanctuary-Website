import { HeroSection } from "@/components/sections/HeroSection";
import { GardensGrid } from "@/components/sections/GardensGrid";
import { SeasonalSpotlight } from "@/components/sections/SeasonalSpotlight";
import { ImpactStats } from "@/components/sections/ImpactStats";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-between">
      <HeroSection />
      <GardensGrid />
      <SeasonalSpotlight />
      <ImpactStats />
    </main>
  );
}
