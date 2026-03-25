export interface Flight {
  _id: string;
  airlineName: string;
  flightNumber: string;
  priceInCents: number;
  origin: string;
  destination: string;
  departureTime: string;
  arrivalTime: string;
  featuredImage?: {
    asset: {
      _ref: string;
      url: string;
    };
  };
}

export interface Destination {
  _id: string;
  title: string;
  description: string;
  image: {
    asset: {
      _ref: string;
      url: string;
    };
  };
}

export interface SearchParams {
  tripType: "round-trip" | "one-way";
  origin: string;
  destination: string;
  departureDate: string;
  returnDate?: string;
  passengers: number;
}
