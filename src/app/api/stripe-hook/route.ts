import { headers } from "next/headers";
import { stripe } from "@/lib/stripe";
import { sendConfirmationEmail } from "@/lib/email";
import Stripe from "stripe";

// Force dynamic — never cache this route
export const dynamic = "force-dynamic";

// GET handler for testing if the route is reachable
export async function GET() {
  return new Response(
    JSON.stringify({ status: "Stripe webhook handler is alive!", timestamp: new Date().toISOString() }),
    { status: 200, headers: { "Content-Type": "application/json" } }
  );
}

export async function POST(request: Request) {
  console.log("🔔 Webhook received!");
  console.log("STRIPE_WEBHOOK_SECRET exists:", !!process.env.STRIPE_WEBHOOK_SECRET);
  console.log("RESEND_API_KEY exists:", !!process.env.RESEND_API_KEY);

  const body = await request.text();
  const headersList = await headers();
  const signature = headersList.get("stripe-signature");

  if (!signature) {
    console.error("❌ No stripe-signature header found");
    return new Response("Missing stripe-signature header", { status: 400 });
  }

  console.log("✅ Signature header found");

  let event: Stripe.Event;

  try {
    event = stripe.webhooks.constructEvent(
      body,
      signature,
      process.env.STRIPE_WEBHOOK_SECRET!
    );
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Unknown verification error";
    console.error("❌ Webhook signature verification failed:", message);
    return new Response(`Webhook Error: ${message}`, { status: 400 });
  }

  console.log("✅ Signature verified. Event type:", event.type);

  if (event.type === "checkout.session.completed") {
    const session = event.data.object as Stripe.Checkout.Session;

    const customerEmail = session.customer_details?.email;
    const metadata = session.metadata;

    console.log("📧 Customer email:", customerEmail);
    console.log("📦 Metadata:", JSON.stringify(metadata));

    if (customerEmail && metadata) {
      try {
        console.log("📤 Sending confirmation email...");
        await sendConfirmationEmail(customerEmail, {
          flightNumber: metadata.flightNumber ?? "",
          origin: metadata.origin ?? "",
          destination: metadata.destination ?? "",
          departureTime: metadata.departureTime ?? "",
          amount: session.amount_total ?? 0,
        });
        console.log("✅ Email sent successfully!");
      } catch (emailError) {
        console.error("❌ Failed to send confirmation email:", emailError);
        // Return 200 so Stripe doesn't retry — email failure is non-critical
      }
    } else {
      console.warn("⚠️ Missing email or metadata — skipping email send");
    }
  }

  return new Response(JSON.stringify({ received: true }), {
    status: 200,
    headers: { "Content-Type": "application/json" },
  });
}
