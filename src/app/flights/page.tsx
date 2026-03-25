import { Plane, Search, SlidersHorizontal } from "lucide-react";
import FlightCard from "@/components/FlightCard";
import type { Flight } from "@/types/flight";

async function getFlights(
  origin?: string,
  destination?: string
): Promise<Flight[]> {
  try {
    if (origin && destination) {
      const { fetchFlightsByRoute } = await import("@/lib/sanity-queries");
      return await fetchFlightsByRoute(origin, destination);
    } else {
      const { fetchAllFlights } = await import("@/lib/sanity-queries");
      return await fetchAllFlights();
    }
  } catch (error) {
    console.error("Error fetching flights from Sanity:", error);
    return [];
  }
}

export default async function FlightsPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const params = await searchParams;
  const origin = typeof params.origin === "string" ? params.origin : undefined;
  const destination =
    typeof params.destination === "string" ? params.destination : undefined;
  const date = typeof params.date === "string" ? params.date : undefined;
  const passengers =
    typeof params.passengers === "string" ? params.passengers : "1";

  const flights = await getFlights(origin, destination);

  const hasSearchCriteria = origin || destination;

  return (
    <div className="min-h-screen bg-[#F5F5F5]">
      {/* Hero header */}
      <div className="bg-gradient-to-br from-[#1E1E1E] to-[#2d2d2d] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-full bg-[#C10016] flex items-center justify-center">
              <Plane className="w-5 h-5 text-white" />
            </div>
            <h1 className="text-3xl sm:text-4xl font-bold">
              {hasSearchCriteria
                ? `Flights${origin ? ` from ${origin.toUpperCase()}` : ""}${destination ? ` to ${destination.toUpperCase()}` : ""}`
                : "Available Flights"}
            </h1>
          </div>
          <p className="text-white/70 text-lg max-w-2xl">
            {hasSearchCriteria
              ? `Showing ${flights.length} flight${flights.length !== 1 ? "s" : ""}${date ? ` on ${new Date(date).toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" })}` : ""}${passengers !== "1" ? ` for ${passengers} passengers` : ""}`
              : "Browse our available routes and find the perfect flight for your journey."}
          </p>

          {/* Search summary pills */}
          {hasSearchCriteria && (
            <div className="flex flex-wrap gap-2 mt-6">
              {origin && (
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white/10 rounded-full text-sm">
                  <Search className="w-3.5 h-3.5" />
                  From: {origin.toUpperCase()}
                </span>
              )}
              {destination && (
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white/10 rounded-full text-sm">
                  <Search className="w-3.5 h-3.5" />
                  To: {destination.toUpperCase()}
                </span>
              )}
              {date && (
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white/10 rounded-full text-sm">
                  <SlidersHorizontal className="w-3.5 h-3.5" />
                  {new Date(date).toLocaleDateString()}
                </span>
              )}
              {passengers !== "1" && (
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white/10 rounded-full text-sm">
                  <SlidersHorizontal className="w-3.5 h-3.5" />
                  {passengers} passengers
                </span>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Flight results */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {flights.length === 0 ? (
          <div className="text-center py-20">
            <Plane className="w-16 h-16 text-gray-300 mx-auto mb-6" />
            <h2 className="text-2xl font-bold text-[#1E1E1E] mb-2">
              No flights found
            </h2>
            <p className="text-gray-600">
              Try adjusting your search criteria or check back later.
            </p>
          </div>
        ) : (
          <div className="space-y-6">
            {flights.map((flight) => (
              <FlightCard key={flight._id} flight={flight} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
