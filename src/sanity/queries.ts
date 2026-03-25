import { groq } from "next-sanity";

export const getAllFlightsQuery = groq`
  *[_type == "flight"] | order(departureTime asc) {
    _id,
    airlineName,
    flightNumber,
    priceInCents,
    origin,
    destination,
    departureTime,
    arrivalTime,
    "featuredImage": featuredImage { asset-> { _ref, url } }
  }
`;

export const getFlightsByRouteQuery = groq`
  *[_type == "flight" && lower(origin) == lower($origin) && lower(destination) == lower($destination)] | order(departureTime asc) {
    _id,
    airlineName,
    flightNumber,
    priceInCents,
    origin,
    destination,
    departureTime,
    arrivalTime,
    "featuredImage": featuredImage { asset-> { _ref, url } }
  }
`;

export const getAllDestinationsQuery = groq`
  *[_type == "destination"] {
    _id,
    title,
    slug,
    description,
    country,
    featured,
    "image": image { asset-> { _ref, url } }
  }
`;

export const getFeaturedDestinationsQuery = groq`
  *[_type == "destination" && featured == true] {
    _id,
    title,
    slug,
    description,
    country,
    featured,
    "image": image { asset-> { _ref, url } }
  }
`;
