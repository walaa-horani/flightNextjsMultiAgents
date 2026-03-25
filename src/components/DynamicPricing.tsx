"use client";

import { Tag, TrendingUp, Clock, AlertTriangle } from "lucide-react";

interface DynamicPricingProps {
  basePrice: number;
  departureDate: string;
}

function getPricingTier(departureDate: string) {
  const now = new Date();
  const departure = new Date(departureDate);
  const diffMs = departure.getTime() - now.getTime();
  const diffDays = Math.ceil(diffMs / (1000 * 60 * 60 * 24));

  if (diffDays > 30) {
    return {
      multiplier: 1.0,
      label: "Early Bird",
      color: "bg-emerald-100 text-emerald-800",
      icon: Tag,
      description: "Best price — book early and save",
    };
  } else if (diffDays >= 15) {
    return {
      multiplier: 1.15,
      label: "Standard",
      color: "bg-blue-100 text-blue-800",
      icon: TrendingUp,
      description: "Prices rising — book soon",
    };
  } else if (diffDays >= 7) {
    return {
      multiplier: 1.3,
      label: "Peak Demand",
      color: "bg-amber-100 text-amber-800",
      icon: Clock,
      description: "High demand — limited availability",
    };
  } else {
    return {
      multiplier: 1.5,
      label: "Last Minute",
      color: "bg-red-100 text-red-800",
      icon: AlertTriangle,
      description: "Last minute pricing applies",
    };
  }
}

export default function DynamicPricing({
  basePrice,
  departureDate,
}: DynamicPricingProps) {
  const tier = getPricingTier(departureDate);
  const adjustedPrice = Math.round(basePrice * tier.multiplier);
  const Icon = tier.icon;
  const hasDiscount = tier.multiplier === 1.0;
  const hasSurcharge = tier.multiplier > 1.0;

  return (
    <div className="space-y-2">
      {/* Price display */}
      <div className="flex items-end gap-2">
        <span className="text-2xl font-bold text-[#1E1E1E]">
          ${(adjustedPrice / 100).toFixed(2)}
        </span>
        {hasSurcharge && (
          <span className="text-sm text-gray-400 line-through mb-0.5">
            ${(basePrice / 100).toFixed(2)}
          </span>
        )}
      </div>

      {/* Pricing badge */}
      <div className="flex items-center gap-2">
        <span
          className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold ${tier.color}`}
        >
          <Icon className="w-3 h-3" />
          {tier.label}
        </span>
      </div>

      {/* Description */}
      <p className="text-xs text-gray-500">{tier.description}</p>
    </div>
  );
}

export { getPricingTier };
