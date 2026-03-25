import { Hero } from "@/components/Hero";
import DestinationsGrid from "@/components/DestinationsGrid";
import LoyaltySection from "@/components/LoyaltySection";
import { MapPin, Star } from "lucide-react";

export default function Home() {
  return (
    <>
      <Hero />

      {/* Popular Destinations */}
      <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
        <div className="text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-sky-light px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-sky-red">
            <MapPin className="h-3.5 w-3.5" />
            Explore the World
          </div>
          <h2 className="text-3xl font-bold tracking-tight text-sky-dark sm:text-4xl">
            Popular Destinations
          </h2>
          <p className="mx-auto mt-3 max-w-md text-gray-500">
            Discover our most sought-after routes and start planning your next
            trip today.
          </p>
        </div>
        <div className="mt-12">
          <DestinationsGrid />
        </div>
      </section>

      {/* Miles & Smiles */}
      <LoyaltySection />
    </>
  );
}
