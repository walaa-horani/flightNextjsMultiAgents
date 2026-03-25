import { Plane, Star, Gift, TrendingUp, Shield, ChevronRight } from "lucide-react";
import Link from "next/link";

const TIERS = [
  {
    name: "Blue",
    miles: "0 – 9,999",
    color: "bg-blue-100 text-blue-700 border-blue-200",
    badge: "bg-blue-500",
    perks: ["1x miles on every flight", "Priority check-in", "Free seat selection"],
  },
  {
    name: "Silver",
    miles: "10,000 – 49,999",
    color: "bg-gray-100 text-gray-700 border-gray-300",
    badge: "bg-gray-400",
    perks: ["1.5x miles on every flight", "Lounge access (2 visits/year)", "Extra baggage allowance", "Priority boarding"],
  },
  {
    name: "Gold",
    miles: "50,000 – 99,999",
    color: "bg-amber-100 text-amber-700 border-amber-300",
    badge: "bg-amber-500",
    perks: ["2x miles on every flight", "Unlimited lounge access", "Free upgrades (when available)", "Dedicated support line", "Bonus miles on partners"],
  },
  {
    name: "Platinum",
    miles: "100,000+",
    color: "bg-purple-100 text-purple-700 border-purple-300",
    badge: "bg-purple-600",
    perks: ["3x miles on every flight", "Guaranteed upgrades", "Private check-in counter", "Annual companion ticket", "Global lounge access", "Personal travel concierge"],
  },
];

const HOW_IT_WORKS = [
  {
    icon: Plane,
    title: "Fly with Sky-Pass",
    description: "Earn miles on every flight you book through Sky-Pass. The farther you fly, the more you earn.",
  },
  {
    icon: TrendingUp,
    title: "Accumulate Miles",
    description: "Miles stack up with every trip. Reach new tiers to unlock bigger rewards and exclusive perks.",
  },
  {
    icon: Gift,
    title: "Redeem Rewards",
    description: "Use your miles for free flights, seat upgrades, lounge passes, or exclusive partner offers.",
  },
];

export default function MilesPage() {
  return (
    <div className="min-h-screen bg-[#F5F5F5]">
      {/* Hero */}
      <div className="bg-gradient-to-br from-[#1E1E1E] to-[#2d2d2d] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-full bg-[#C10016] flex items-center justify-center">
              <Star className="w-5 h-5 text-white" />
            </div>
            <h1 className="text-3xl sm:text-4xl font-bold">Miles & Smiles</h1>
          </div>
          <p className="text-white/70 text-lg max-w-2xl">
            Every flight earns you miles. Every mile brings you closer to your
            next free adventure. Join our loyalty program and fly smarter.
          </p>
          <Link
            href="/flights"
            className="inline-flex items-center gap-2 mt-8 px-6 py-3 bg-[#C10016] text-white font-semibold rounded-lg hover:bg-[#a00012] transition-colors"
          >
            <Plane className="w-4 h-4" />
            Start Earning Miles
            <ChevronRight className="w-4 h-4" />
          </Link>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-20">
        {/* How it works */}
        <section>
          <div className="text-center mb-12">
            <p className="text-sm font-semibold tracking-widest text-[#C10016] uppercase mb-3">
              Simple & Rewarding
            </p>
            <h2 className="text-3xl font-bold text-[#1E1E1E]">How It Works</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {HOW_IT_WORKS.map((step, index) => (
              <div
                key={step.title}
                className="bg-white rounded-xl p-8 shadow-sm border border-gray-100 text-center"
              >
                <div className="w-14 h-14 rounded-full bg-[#C10016]/10 flex items-center justify-center mx-auto mb-5">
                  <step.icon className="w-7 h-7 text-[#C10016]" />
                </div>
                <div className="w-7 h-7 rounded-full bg-[#C10016] text-white text-sm font-bold flex items-center justify-center mx-auto mb-4">
                  {index + 1}
                </div>
                <h3 className="text-lg font-bold text-[#1E1E1E] mb-3">
                  {step.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Membership tiers */}
        <section>
          <div className="text-center mb-12">
            <p className="text-sm font-semibold tracking-widest text-[#C10016] uppercase mb-3">
              Loyalty Tiers
            </p>
            <h2 className="text-3xl font-bold text-[#1E1E1E]">
              Your Journey to the Top
            </h2>
            <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
              The more you fly, the higher your tier — and the better your
              rewards. Start at Blue and work your way to Platinum.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {TIERS.map((tier) => (
              <div
                key={tier.name}
                className={`bg-white rounded-xl shadow-sm border-2 overflow-hidden ${tier.color}`}
              >
                <div className={`${tier.badge} px-6 py-4`}>
                  <div className="flex items-center gap-2">
                    <Shield className="w-5 h-5 text-white" />
                    <span className="text-white font-bold text-lg">
                      {tier.name}
                    </span>
                  </div>
                  <p className="text-white/80 text-sm mt-1">{tier.miles} miles/year</p>
                </div>
                <div className="p-6">
                  <ul className="space-y-2.5">
                    {tier.perks.map((perk) => (
                      <li key={perk} className="flex items-start gap-2 text-sm text-gray-700">
                        <Star className="w-4 h-4 text-[#C10016] shrink-0 mt-0.5" />
                        {perk}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="bg-gradient-to-br from-[#C10016] to-[#8b0011] rounded-2xl p-10 text-white text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to start earning?</h2>
          <p className="text-white/80 max-w-xl mx-auto mb-8">
            Book your next flight today and watch your miles grow. Every journey
            counts towards your next reward.
          </p>
          <Link
            href="/flights"
            className="inline-flex items-center gap-2 px-8 py-4 bg-white text-[#C10016] font-bold rounded-lg hover:bg-gray-100 transition-colors shadow-lg"
          >
            <Plane className="w-5 h-5" />
            Browse Flights
          </Link>
        </section>
      </div>
    </div>
  );
}
