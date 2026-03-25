import { MapPin } from "lucide-react";
import type { Destination } from "@/types/flight";

async function getDestinations() {
  try {
    const { fetchFeaturedDestinations } = await import(
      "@/lib/sanity-queries"
    );
    return await fetchFeaturedDestinations();
  } catch (error) {
    console.error("Error fetching featured destinations from Sanity:", error);
    return [];
  }
}

const PLACEHOLDER_IMAGES = [
  "https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?w=600&h=400&fit=crop",
  "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=600&h=400&fit=crop",
  "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=600&h=400&fit=crop",
  "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=600&h=400&fit=crop",
  "https://images.unsplash.com/photo-1583422409516-2895a77efded?w=600&h=400&fit=crop",
  "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=600&h=400&fit=crop",
  "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=600&h=400&fit=crop",
  "https://images.unsplash.com/photo-1641128324972-af3212f0f6bd?w=600&h=400&fit=crop",
];

export default async function DestinationsGrid() {
  const destinations = await getDestinations();

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-[#F5F5F5]">
      <div className="max-w-7xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-14">
          <p className="text-sm font-semibold tracking-widest text-[#C10016] uppercase mb-3">
            Explore the World
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#1E1E1E]">
            Featured Destinations
          </h2>
          <p className="mt-4 text-gray-600 max-w-2xl mx-auto text-lg">
            From the ancient wonders of Istanbul to the glittering skyline of
            Dubai, discover your next adventure.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {destinations.map((dest, index) => {
            const hasImage = dest.image?.asset?.url;
            const imgSrc = hasImage
              ? dest.image.asset.url
              : PLACEHOLDER_IMAGES[index % PLACEHOLDER_IMAGES.length];
            const country =
              (dest as Destination & { country?: string }).country ?? "";

            return (
              <div
                key={dest._id}
                className="group bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
              >
                {/* Image */}
                <div className="relative h-52 overflow-hidden bg-gray-200">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={imgSrc}
                    alt={dest.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                  {country && (
                    <div className="absolute bottom-3 left-3 flex items-center gap-1.5 text-white text-sm font-medium">
                      <MapPin className="w-3.5 h-3.5" />
                      {country}
                    </div>
                  )}
                </div>

                {/* Text */}
                <div className="p-5">
                  <h3 className="text-lg font-bold text-[#1E1E1E] mb-2 group-hover:text-[#C10016] transition-colors">
                    {dest.title}
                  </h3>
                  <p className="text-sm text-gray-600 leading-relaxed line-clamp-3">
                    {dest.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
