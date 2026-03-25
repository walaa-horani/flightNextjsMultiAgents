import { Star, Crown, Award, Check } from "lucide-react";

const TIERS = [
  {
    name: "Classic",
    icon: Star,
    minimumMiles: "0",
    color: "from-white/10 to-white/5",
    borderColor: "border-white/20",
    perks: [
      "Earn 1 mile per km flown",
      "Access to member-only fares",
      "Online check-in priority",
      "Birthday bonus miles",
      "Partner hotel discounts",
    ],
  },
  {
    name: "Classic Plus",
    icon: Crown,
    minimumMiles: "25,000",
    color: "from-white/20 to-white/10",
    borderColor: "border-white/30",
    featured: true,
    perks: [
      "Earn 1.5x miles per km flown",
      "Extra 10 kg baggage allowance",
      "Priority boarding",
      "Dedicated check-in counters",
      "Seat selection priority",
      "Complimentary upgrades (subject to availability)",
    ],
  },
  {
    name: "Elite",
    icon: Award,
    minimumMiles: "50,000",
    color: "from-yellow-400/20 to-yellow-400/5",
    borderColor: "border-yellow-400/40",
    perks: [
      "Earn 2x miles per km flown",
      "Lounge access worldwide",
      "Extra 20 kg baggage allowance",
      "Priority boarding & fast track",
      "Guaranteed seat reservations",
      "Free upgrades when available",
      "Dedicated concierge service",
      "Complimentary chauffeur transfer",
    ],
  },
];

export default function LoyaltySection() {
  return (
    <section className="relative py-24 px-4 sm:px-6 lg:px-8 bg-[#C10016] overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-96 h-96 rounded-full bg-white/5" />
        <div className="absolute -bottom-20 -left-20 w-72 h-72 rounded-full bg-white/5" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-white/[0.02]" />
      </div>

      <div className="relative max-w-7xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-16">
          <p className="text-sm font-semibold tracking-widest text-white/70 uppercase mb-3">
            Loyalty Program
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-white">
            Sky-Pass Miles &amp; Rewards
          </h2>
          <p className="mt-4 text-white/80 max-w-2xl mx-auto text-lg">
            Earn miles with every flight and unlock exclusive privileges.
            The more you fly, the greater the rewards.
          </p>
        </div>

        {/* Tier cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TIERS.map((tier) => {
            const Icon = tier.icon;
            return (
              <div
                key={tier.name}
                className={`relative rounded-2xl border ${tier.borderColor} bg-gradient-to-b ${tier.color} backdrop-blur-sm p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-black/20 ${
                  tier.featured ? "md:-translate-y-2 ring-2 ring-white/30" : ""
                }`}
              >
                {tier.featured && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 bg-white text-[#C10016] text-xs font-bold rounded-full uppercase tracking-wider">
                    Most Popular
                  </div>
                )}

                {/* Icon and name */}
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 rounded-xl bg-white/15 flex items-center justify-center">
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white">
                      {tier.name}
                    </h3>
                    <p className="text-sm text-white/60">
                      {tier.minimumMiles === "0"
                        ? "Starting tier"
                        : `${tier.minimumMiles}+ miles`}
                    </p>
                  </div>
                </div>

                {/* Divider */}
                <div className="border-t border-white/10 mb-6" />

                {/* Perks */}
                <ul className="space-y-3">
                  {tier.perks.map((perk) => (
                    <li
                      key={perk}
                      className="flex items-start gap-2.5 text-sm text-white/90"
                    >
                      <Check className="w-4 h-4 text-white/70 mt-0.5 shrink-0" />
                      <span>{perk}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
