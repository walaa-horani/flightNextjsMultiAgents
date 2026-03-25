import Link from "next/link";
import { CheckCircle } from "lucide-react";

export default function BookingSuccessPage() {
  return (
    <main className="min-h-screen bg-zinc-50 flex items-center justify-center px-4">
      <div className="max-w-md w-full text-center">
        <div className="bg-white rounded-2xl shadow-lg p-10">
          <div className="flex justify-center mb-6">
            <div className="bg-emerald-50 rounded-full p-4">
              <CheckCircle className="w-16 h-16 text-emerald-500" />
            </div>
          </div>

          <h1 className="text-3xl font-bold text-zinc-900 mb-3">
            Booking Confirmed!
          </h1>

          <p className="text-zinc-500 text-lg mb-2">
            Your e-ticket has been sent to your email.
          </p>

          <p className="text-zinc-400 text-sm mb-8">
            Check your inbox for flight details and boarding information.
          </p>

          <div className="h-px bg-zinc-200 mb-8" />

          <Link
            href="/"
            className="inline-block bg-[#C10016] hover:bg-[#a30013] text-white font-semibold px-8 py-3 rounded-lg transition-colors duration-200"
          >
            Back to Home
          </Link>
        </div>

        <p className="mt-6 text-zinc-400 text-xs">
          &copy; {new Date().getFullYear()} Sky-Pass. All rights reserved.
        </p>
      </div>
    </main>
  );
}
