"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowRightLeft,
  CalendarDays,
  MapPin,
  Users,
  Search,
} from "lucide-react";
import type { SearchParams } from "@/types/flight";

type TripType = SearchParams["tripType"];

export function SearchWidget() {
  const router = useRouter();
  const [tripType, setTripType] = useState<TripType>("round-trip");
  const [origin, setOrigin] = useState("");
  const [destination, setDestination] = useState("");
  const [departureDate, setDepartureDate] = useState("");
  const [returnDate, setReturnDate] = useState("");
  const [passengers, setPassengers] = useState(1);
  const [dateError, setDateError] = useState("");

  const today = new Date().toISOString().split("T")[0];

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setDateError("");

    if (departureDate < today) {
      setDateError("Departure date cannot be in the past.");
      return;
    }
    if (tripType === "round-trip" && returnDate && returnDate <= departureDate) {
      setDateError("Return date must be after the departure date.");
      return;
    }

    const params = new URLSearchParams({
      tripType,
      origin,
      destination,
      date: departureDate,
      passengers: String(passengers),
    });

    if (tripType === "round-trip" && returnDate) {
      params.set("returnDate", returnDate);
    }

    router.push(`/flights?${params.toString()}`);
  }

  function swapCities() {
    setOrigin(destination);
    setDestination(origin);
  }

  return (
    <div className="w-full max-w-4xl mx-auto">
      <div className="rounded-2xl bg-white/95 backdrop-blur-md p-6 shadow-2xl shadow-black/10 border border-white/20">
        {/* Trip Type Tabs */}
        <div className="mb-6 flex gap-1 rounded-xl bg-sky-light p-1">
          {(["round-trip", "one-way"] as const).map((type) => (
            <button
              key={type}
              type="button"
              onClick={() => setTripType(type)}
              className={`flex-1 cursor-pointer rounded-lg px-4 py-2.5 text-sm font-semibold transition-all ${
                tripType === type
                  ? "bg-white text-sky-dark shadow-sm"
                  : "text-gray-500 hover:text-gray-700"
              }`}
            >
              {type === "round-trip" ? "Round-trip" : "One-way"}
            </button>
          ))}
        </div>

        <form onSubmit={handleSubmit}>
          {/* Fields Grid */}
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-12">
            {/* Origin */}
            <div className="relative lg:col-span-3">
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-gray-400">
                From
              </label>
              <div className="relative">
                <MapPin className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  value={origin}
                  onChange={(e) => setOrigin(e.target.value)}
                  placeholder="City or airport"
                  required
                  className="h-12 w-full rounded-xl border border-gray-200 bg-sky-light/50 pl-10 pr-4 text-sm font-medium text-sky-dark placeholder:text-gray-400 transition-colors focus:border-sky-red focus:bg-white focus:outline-none"
                />
              </div>
            </div>

            {/* Swap Button */}
            <div className="hidden items-end justify-center pb-1 lg:flex lg:col-span-1">
              <button
                type="button"
                onClick={swapCities}
                className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-gray-200 bg-white text-gray-500 transition-all hover:border-sky-red hover:text-sky-red hover:shadow-sm"
                aria-label="Swap origin and destination"
              >
                <ArrowRightLeft className="h-4 w-4" />
              </button>
            </div>

            {/* Destination */}
            <div className="relative lg:col-span-3">
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-gray-400">
                To
              </label>
              <div className="relative">
                <MapPin className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  value={destination}
                  onChange={(e) => setDestination(e.target.value)}
                  placeholder="City or airport"
                  required
                  className="h-12 w-full rounded-xl border border-gray-200 bg-sky-light/50 pl-10 pr-4 text-sm font-medium text-sky-dark placeholder:text-gray-400 transition-colors focus:border-sky-red focus:bg-white focus:outline-none"
                />
              </div>
            </div>

            {/* Departure Date */}
            <div className="lg:col-span-2">
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-gray-400">
                Departure
              </label>
              <div className="relative">
                <CalendarDays className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                <input
                  type="date"
                  value={departureDate}
                  onChange={(e) => { setDepartureDate(e.target.value); setReturnDate(""); setDateError(""); }}
                  required
                  min={today}
                  className="h-12 w-full rounded-xl border border-gray-200 bg-sky-light/50 pl-10 pr-3 text-sm font-medium text-sky-dark transition-colors focus:border-sky-red focus:bg-white focus:outline-none"
                />
              </div>
            </div>

            {/* Return Date (round-trip only) */}
            {tripType === "round-trip" && (
              <div className="lg:col-span-2">
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-gray-400">
                  Return
                </label>
                <div className="relative">
                  <CalendarDays className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                  <input
                    type="date"
                    value={returnDate}
                    onChange={(e) => { setReturnDate(e.target.value); setDateError(""); }}
                    min={departureDate || today}
                    className="h-12 w-full rounded-xl border border-gray-200 bg-sky-light/50 pl-10 pr-3 text-sm font-medium text-sky-dark transition-colors focus:border-sky-red focus:bg-white focus:outline-none"
                  />
                </div>
              </div>
            )}

            {/* Passengers */}
            <div
              className={
                tripType === "one-way" ? "lg:col-span-2" : "lg:col-span-1"
              }
            >
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-gray-400">
                Guests
              </label>
              <div className="relative">
                <Users className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                <select
                  value={passengers}
                  onChange={(e) => setPassengers(Number(e.target.value))}
                  className="h-12 w-full cursor-pointer appearance-none rounded-xl border border-gray-200 bg-sky-light/50 pl-10 pr-8 text-sm font-medium text-sky-dark transition-colors focus:border-sky-red focus:bg-white focus:outline-none"
                >
                  {Array.from({ length: 9 }, (_, i) => i + 1).map((n) => (
                    <option key={n} value={n}>
                      {n}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Date error */}
          {dateError && (
            <p className="mt-3 text-sm font-medium text-red-600">{dateError}</p>
          )}

          {/* Search Button */}
          <button
            type="submit"
            className="mt-5 flex h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-sky-red text-sm font-bold uppercase tracking-wider text-white shadow-lg shadow-sky-red/25 transition-all hover:bg-red-700 hover:shadow-xl hover:shadow-sky-red/30 active:scale-[0.98]"
          >
            <Search className="h-4 w-4" />
            Search Flights
          </button>
        </form>
      </div>
    </div>
  );
}
