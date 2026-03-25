"use client";

import Link from "next/link";
import { Plane, Clock, MapPin } from "lucide-react";
import DynamicPricing from "@/components/DynamicPricing";
import type { Flight } from "@/types/flight";

interface FlightCardProps {
  flight: Flight;
}

function formatTime(dateStr: string): string {
  const date = new Date(dateStr);
  return date.toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  });
}

function calculateDuration(departure: string, arrival: string): string {
  const dep = new Date(departure);
  const arr = new Date(arrival);
  const diffMs = arr.getTime() - dep.getTime();
  const hours = Math.floor(diffMs / (1000 * 60 * 60));
  const minutes = Math.floor((diffMs % (1000 * 60 * 60)) / (1000 * 60));
  return `${hours}h ${minutes}m`;
}

export default function FlightCard({ flight }: FlightCardProps) {
  const duration = calculateDuration(flight.departureTime, flight.arrivalTime);

  return (
    <div className="group bg-white rounded-xl shadow-sm border border-gray-100 hover:shadow-lg transition-all duration-300 overflow-hidden">
      <div className="p-6">
        {/* Header: Airline info */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#C10016]/10 flex items-center justify-center">
              <Plane className="w-5 h-5 text-[#C10016]" />
            </div>
            <div>
              <p className="font-semibold text-[#1E1E1E]">
                {flight.airlineName}
              </p>
              <p className="text-sm text-gray-500">{flight.flightNumber}</p>
            </div>
          </div>
          <div className="flex items-center gap-1.5 text-sm text-gray-500">
            <Clock className="w-4 h-4" />
            <span>{duration}</span>
          </div>
        </div>

        {/* Route visualization */}
        <div className="flex items-center gap-4 mb-6">
          {/* Departure */}
          <div className="flex-1 text-left">
            <p className="text-2xl font-bold text-[#1E1E1E]">
              {formatTime(flight.departureTime)}
            </p>
            <div className="flex items-center gap-1 mt-1">
              <MapPin className="w-3.5 h-3.5 text-gray-400" />
              <span className="text-sm font-medium text-gray-600">
                {flight.origin}
              </span>
            </div>
          </div>

          {/* Flight path visual */}
          <div className="flex-1 flex items-center justify-center relative">
            <div className="w-full h-px bg-gray-300 relative">
              <div className="absolute left-0 top-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-[#C10016]" />
              <Plane className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 text-[#C10016] rotate-0" />
              <div className="absolute right-0 top-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-[#C10016]" />
            </div>
          </div>

          {/* Arrival */}
          <div className="flex-1 text-right">
            <p className="text-2xl font-bold text-[#1E1E1E]">
              {formatTime(flight.arrivalTime)}
            </p>
            <div className="flex items-center gap-1 mt-1 justify-end">
              <MapPin className="w-3.5 h-3.5 text-gray-400" />
              <span className="text-sm font-medium text-gray-600">
                {flight.destination}
              </span>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-dashed border-gray-200 my-4" />

        {/* Price and CTA */}
        <div className="flex items-end justify-between">
          <DynamicPricing
            basePrice={flight.priceInCents}
            departureDate={flight.departureTime}
          />
          <Link
            href={`/booking?flightId=${flight._id}`}
            className="inline-flex items-center gap-2 px-6 py-3 bg-[#C10016] text-white font-semibold rounded-lg hover:bg-[#a00012] active:scale-[0.98] transition-all duration-200 shadow-sm hover:shadow-md"
          >
            Book Now
            <Plane className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
