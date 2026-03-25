"use server";

import { stripe } from "@/lib/stripe";
import { redirect } from "next/navigation";
import { headers } from "next/headers";

export async function createCheckoutSession(
  flightId: string,
  priceInCents: number,
  flightNumber: string,
  origin: string,
  destination: string,
  departureTime: string
) {
  if (!flightId || !priceInCents || priceInCents <= 0) {
    throw new Error("Invalid flight data");
  }

  const headersList = await headers();
  const host = headersList.get("host"); // flight-app-nextjs.vercel.app
  const protocol = host?.includes("localhost") ? "http" : "https";
  const baseUrl = `${protocol}://${host}`;

  const session = await stripe.checkout.sessions.create({
    mode: "payment",
    line_items: [
      {
        price_data: {
          currency: "usd",
          product_data: {
            name: `Flight ${flightNumber}`,
            description: `${origin} to ${destination} - ${new Date(departureTime).toLocaleString()}`,
          },
          unit_amount: priceInCents,
        },
        quantity: 1,
      },
    ],
    metadata: {
      flightId,
      flightNumber,
      origin,
      destination,
      departureTime,
    },
    success_url: `${baseUrl}/booking/success?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${baseUrl}/booking/cancel`,
  });

  if (!session.url) {
    throw new Error("Failed to create checkout session");
  }

  redirect(session.url);
}
