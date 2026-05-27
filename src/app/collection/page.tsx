import { HerbariumGrid } from "@/components/collection/HerbariumGrid";
import { plantsData } from "@/data/plants";

export default function CollectionPage() {
  return (
    <main className="min-h-screen pt-32 pb-24 bg-earth-cream relative z-10">
      
      {/* Header Section */}
      <div className="w-full max-w-7xl mx-auto px-6 mb-16">
        <h1 className="font-display text-5xl md:text-7xl text-forest-900 mb-6">Digital Herbarium</h1>
        <p className="font-sans text-lg text-forest-800 max-w-2xl leading-relaxed">
          Explore our living database of flora. The Verdant Sanctuary is home to thousands of 
          species, carefully cataloged to assist researchers, enthusiasts, and our visitors.
        </p>
      </div>

      {/* Grid Client Component */}
      <HerbariumGrid initialPlants={plantsData} />

    </main>
  );
}
