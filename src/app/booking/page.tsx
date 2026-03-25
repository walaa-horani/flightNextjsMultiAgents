import {
  Plane,
  MapPin,
  Clock,
  CreditCard,
  Shield,
  CheckCircle,
} from "lucide-react";
import { createCheckoutSession } from "@/lib/actions";
import type { Flight } from "@/types/flight";

const FALLBACK_FLIGHTS: Record<string, Flight> = {
  "flight-1": {
    _id: "flight-1",
    airlineName: "Sky-Pass Airlines",
    flightNumber: "SP-101",
    priceInCents: 32500,
    origin: "IST",
    destination: "CDG",
    departureTime: new Date(
      Date.now() + 45 * 24 * 60 * 60 * 1000
    ).toISOString(),
    arrivalTime: new Date(
      Date.now() + 45 * 24 * 60 * 60 * 1000 + 4 * 60 * 60 * 1000
    ).toISOString(),
  },
  "flight-2": {
    _id: "flight-2",
    airlineName: "Sky-Pass Airlines",
    flightNumber: "SP-205",
    priceInCents: 48900,
    origin: "IST",
    destination: "JFK",
    departureTime: new Date(
      Date.now() + 20 * 24 * 60 * 60 * 1000
    ).toISOString(),
    arrivalTime: new Date(
      Date.now() + 20 * 24 * 60 * 60 * 1000 + 11 * 60 * 60 * 1000
    ).toISOString(),
  },
  "flight-3": {
    _id: "flight-3",
    airlineName: "Sky-Pass Airlines",
    flightNumber: "SP-310",
    priceInCents: 27800,
    origin: "IST",
    destination: "DXB",
    departureTime: new Date(
      Date.now() + 10 * 24 * 60 * 60 * 1000
    ).toISOString(),
    arrivalTime: new Date(
      Date.now() + 10 * 24 * 60 * 60 * 1000 + 4.5 * 60 * 60 * 1000
    ).toISOString(),
  },
  "flight-4": {
    _id: "flight-4",
    airlineName: "Sky-Pass Airlines",
    flightNumber: "SP-412",
    priceInCents: 19900,
    origin: "IST",
    destination: "BCN",
    departureTime: new Date(
      Date.now() + 3 * 24 * 60 * 60 * 1000
    ).toISOString(),
    arrivalTime: new Date(
      Date.now() + 3 * 24 * 60 * 60 * 1000 + 3.5 * 60 * 60 * 1000
    ).toISOString(),
  },
  "flight-5": {
    _id: "flight-5",
    airlineName: "Sky-Pass Airlines",
    flightNumber: "SP-518",
    priceInCents: 55000,
    origin: "IST",
    destination: "NRT",
    departureTime: new Date(
      Date.now() + 60 * 24 * 60 * 60 * 1000
    ).toISOString(),
    arrivalTime: new Date(
      Date.now() + 60 * 24 * 60 * 60 * 1000 + 12 * 60 * 60 * 1000
    ).toISOString(),
  },
};

async function getFlight(flightId: string): Promise<Flight | null> {
  // Try Sanity first
  try {
    const { fetchAllFlights } = await import("@/lib/sanity-queries");
    const flights = await fetchAllFlights();
    const found = flights.find((f) => f._id === flightId);
    if (found) return found;
  } catch {
    // Sanity not connected
  }

  // Fall back to mock data
  return FALLBACK_FLIGHTS[flightId] ?? null;
}

function formatDateTime(dateStr: string) {
  const date = new Date(dateStr);
  return {
    time: date.toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    }),
    date: date.toLocaleDateString("en-US", {
      weekday: "short",
      month: "short",
      day: "numeric",
      year: "numeric",
    }),
  };
}

function getDuration(departure: string, arrival: string): string {
  const dep = new Date(departure);
  const arr = new Date(arrival);
  const diffMs = arr.getTime() - dep.getTime();
  const hours = Math.floor(diffMs / (1000 * 60 * 60));
  const minutes = Math.floor((diffMs % (1000 * 60 * 60)) / (1000 * 60));
  return `${hours}h ${minutes}m`;
}

function getDynamicPrice(basePrice: number, departureDate: string): number {
  const now = new Date();
  const departure = new Date(departureDate);
  const diffDays = Math.ceil(
    (departure.getTime() - now.getTime()) / (1000 * 60 * 60 * 24)
  );
  if (diffDays > 30) return basePrice;
  if (diffDays >= 15) return Math.round(basePrice * 1.15);
  if (diffDays >= 7) return Math.round(basePrice * 1.3);
  return Math.round(basePrice * 1.5);
}

export default async function BookingPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const params = await searchParams;
  const flightId =
    typeof params.flightId === "string" ? params.flightId : null;

  if (!flightId) {
    return (
      <div className="min-h-screen bg-[#F5F5F5] flex items-center justify-center">
        <div className="text-center px-4">
          <Plane className="w-16 h-16 text-gray-300 mx-auto mb-6" />
          <h1 className="text-2xl font-bold text-[#1E1E1E] mb-2">
            No flight selected
          </h1>
          <p className="text-gray-600 mb-8">
            Please select a flight from our search results.
          </p>
          <a
            href="/flights"
            className="inline-flex items-center gap-2 px-6 py-3 bg-[#C10016] text-white font-semibold rounded-lg hover:bg-[#a00012] transition-colors"
          >
            <Plane className="w-4 h-4" />
            Browse Flights
          </a>
        </div>
      </div>
    );
  }

  const flight = await getFlight(flightId);

  if (!flight) {
    return (
      <div className="min-h-screen bg-[#F5F5F5] flex items-center justify-center">
        <div className="text-center px-4">
          <Plane className="w-16 h-16 text-gray-300 mx-auto mb-6" />
          <h1 className="text-2xl font-bold text-[#1E1E1E] mb-2">
            Flight not found
          </h1>
          <p className="text-gray-600 mb-8">
            The flight you selected is no longer available.
          </p>
          <a
            href="/flights"
            className="inline-flex items-center gap-2 px-6 py-3 bg-[#C10016] text-white font-semibold rounded-lg hover:bg-[#a00012] transition-colors"
          >
            <Plane className="w-4 h-4" />
            Browse Flights
          </a>
        </div>
      </div>
    );
  }

  const departure = formatDateTime(flight.departureTime);
  const arrival = formatDateTime(flight.arrivalTime);
  const duration = getDuration(flight.departureTime, flight.arrivalTime);
  const finalPrice = getDynamicPrice(flight.priceInCents, flight.departureTime);

  // Bind args for the server action
  const checkoutAction = createCheckoutSession.bind(
    null,
    flight._id,
    finalPrice,
    flight.flightNumber,
    flight.origin,
    flight.destination,
    flight.departureTime
  );

  return (
    <div className="min-h-screen bg-[#F5F5F5]">
      {/* Header */}
      <div className="bg-gradient-to-br from-[#1E1E1E] to-[#2d2d2d] text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <p className="text-sm font-semibold tracking-widest text-[#C10016] uppercase mb-2">
            Booking Confirmation
          </p>
          <h1 className="text-3xl sm:text-4xl font-bold">
            {flight.origin} to {flight.destination}
          </h1>
          <p className="text-white/70 mt-2">
            Review your flight details and proceed to payment.
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Flight details - left column */}
          <div className="lg:col-span-2 space-y-6">
            {/* Flight card */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
              <div className="px-6 py-4 bg-[#C10016] text-white flex items-center gap-3">
                <Plane className="w-5 h-5" />
                <span className="font-semibold">
                  {flight.airlineName} - {flight.flightNumber}
                </span>
              </div>

              <div className="p-6">
                {/* Route */}
                <div className="flex items-center gap-6 mb-8">
                  {/* Departure */}
                  <div className="flex-1">
                    <p className="text-3xl font-bold text-[#1E1E1E]">
                      {departure.time}
                    </p>
                    <div className="flex items-center gap-1.5 mt-1">
                      <MapPin className="w-4 h-4 text-gray-400" />
                      <span className="text-sm font-medium text-gray-600">
                        {flight.origin}
                      </span>
                    </div>
                    <p className="text-xs text-gray-500 mt-1">
                      {departure.date}
                    </p>
                  </div>

                  {/* Flight path */}
                  <div className="flex-1 flex flex-col items-center gap-1">
                    <span className="text-xs text-gray-500 flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {duration}
                    </span>
                    <div className="w-full h-px bg-gray-300 relative">
                      <div className="absolute left-0 top-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-[#C10016]" />
                      <Plane className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 text-[#C10016]" />
                      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-[#C10016]" />
                    </div>
                    <span className="text-xs text-gray-400">Direct</span>
                  </div>

                  {/* Arrival */}
                  <div className="flex-1 text-right">
                    <p className="text-3xl font-bold text-[#1E1E1E]">
                      {arrival.time}
                    </p>
                    <div className="flex items-center gap-1.5 mt-1 justify-end">
                      <MapPin className="w-4 h-4 text-gray-400" />
                      <span className="text-sm font-medium text-gray-600">
                        {flight.destination}
                      </span>
                    </div>
                    <p className="text-xs text-gray-500 mt-1">
                      {arrival.date}
                    </p>
                  </div>
                </div>

                {/* Included amenities */}
                <div className="border-t border-dashed border-gray-200 pt-6">
                  <h3 className="text-sm font-semibold text-[#1E1E1E] mb-3">
                    Included in your fare
                  </h3>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    {[
                      "23 kg checked baggage",
                      "8 kg carry-on",
                      "In-flight meals",
                      "Seat selection",
                      "Entertainment system",
                      "Wi-Fi access",
                    ].map((amenity) => (
                      <div
                        key={amenity}
                        className="flex items-center gap-2 text-sm text-gray-600"
                      >
                        <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0" />
                        <span>{amenity}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Price summary - right column */}
          <div className="space-y-6">
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 sticky top-8">
              <h2 className="text-lg font-bold text-[#1E1E1E] mb-4">
                Price Summary
              </h2>

              <div className="space-y-3 mb-6">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Base fare</span>
                  <span className="text-[#1E1E1E]">
                    ${(flight.priceInCents / 100).toFixed(2)}
                  </span>
                </div>
                {finalPrice !== flight.priceInCents && (
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Demand adjustment</span>
                    <span className="text-amber-600">
                      +$
                      {((finalPrice - flight.priceInCents) / 100).toFixed(2)}
                    </span>
                  </div>
                )}
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Taxes &amp; fees</span>
                  <span className="text-gray-400">Included</span>
                </div>
                <div className="border-t border-gray-200 pt-3">
                  <div className="flex justify-between">
                    <span className="font-semibold text-[#1E1E1E]">Total</span>
                    <span className="text-2xl font-bold text-[#C10016]">
                      ${(finalPrice / 100).toFixed(2)}
                    </span>
                  </div>
                </div>
              </div>

              {/* Payment button */}
              <form action={checkoutAction}>
                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-2 px-6 py-4 bg-[#C10016] text-white font-semibold rounded-lg hover:bg-[#a00012] active:scale-[0.98] transition-all duration-200 shadow-md hover:shadow-lg cursor-pointer"
                >
                  <CreditCard className="w-5 h-5" />
                  Proceed to Payment
                </button>
              </form>

              {/* Trust badges */}
              <div className="flex items-center gap-2 mt-4 justify-center text-xs text-gray-500">
                <Shield className="w-4 h-4 text-emerald-500" />
                <span>Secured by Stripe. 256-bit encryption.</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
