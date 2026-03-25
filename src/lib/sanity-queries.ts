import { sanityClient } from "@/lib/sanity";
import {
  getAllFlightsQuery,
  getFlightsByRouteQuery,
  getAllDestinationsQuery,
  getFeaturedDestinationsQuery,
} from "@/sanity/queries";
import type { Flight, Destination } from "@/types/flight";

export async function fetchAllFlights(): Promise<Flight[]> {
  return sanityClient.fetch<Flight[]>(getAllFlightsQuery);
}

export async function fetchFlightsByRoute(
  origin: string,
  destination: string
): Promise<Flight[]> {
  return sanityClient.fetch<Flight[]>(getFlightsByRouteQuery, {
    origin,
    destination,
  });
}

export async function fetchAllDestinations(): Promise<Destination[]> {
  return sanityClient.fetch<Destination[]>(getAllDestinationsQuery);
}

export async function fetchFeaturedDestinations(): Promise<Destination[]> {
  return sanityClient.fetch<Destination[]>(getFeaturedDestinationsQuery);
}
