import Link from "next/link";
import { XCircle } from "lucide-react";

export default function BookingCancelPage() {
  return (
    <main className="min-h-screen bg-zinc-50 flex items-center justify-center px-4">
      <div className="max-w-md w-full text-center">
        <div className="bg-white rounded-2xl shadow-lg p-10">
          <div className="flex justify-center mb-6">
            <div className="bg-red-50 rounded-full p-4">
              <XCircle className="w-16 h-16 text-[#C10016]" />
            </div>
          </div>

          <h1 className="text-3xl font-bold text-zinc-900 mb-3">
            Payment Cancelled
          </h1>

          <p className="text-zinc-500 text-lg mb-2">
            Your booking was not completed.
          </p>

          <p className="text-zinc-400 text-sm mb-8">
            No charges were made to your account. You can try again anytime.
          </p>

          <div className="h-px bg-zinc-200 mb-8" />

          <Link
            href="/flights"
            className="inline-block bg-[#C10016] hover:bg-[#a30013] text-white font-semibold px-8 py-3 rounded-lg transition-colors duration-200"
          >
            Browse Flights
          </Link>
        </div>

        <p className="mt-6 text-zinc-400 text-xs">
          &copy; {new Date().getFullYear()} Sky-Pass. All rights reserved.
        </p>
      </div>
    </main>
  );
}
