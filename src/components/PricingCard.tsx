import { Check, X } from "lucide-react";

interface PricingCardProps {
  name: string;
  price: string;
  period?: string;
  description: string;
  features: { text: string; included: boolean }[];
  ctaLabel: string;
  ctaHref: string;
  popular?: boolean;
}

export default function PricingCard({
  name,
  price,
  period,
  description,
  features,
  ctaLabel,
  ctaHref,
  popular,
}: PricingCardProps) {
  return (
    <div
      className={`p-8 rounded-2xl relative ${
        popular
          ? "bg-primary-600 text-white ring-2 ring-primary-600"
          : "bg-white border border-gray-200"
      }`}
    >
      {popular && (
        <span className="absolute -top-3 right-4 bg-primary-500 text-white text-xs px-3 py-1 rounded-full font-medium">
          Most Popular
        </span>
      )}
      <h3 className={`text-xl font-semibold ${popular ? "text-white" : "text-gray-900"}`}>
        {name}
      </h3>
      <p className={`text-sm mt-1 ${popular ? "text-white/70" : "text-gray-500"}`}>
        {description}
      </p>
      <div className="mt-6 mb-6">
        <span className={`text-4xl font-bold ${popular ? "text-white" : "text-gray-900"}`}>
          {price}
        </span>
        {period && (
          <span className={`text-sm ml-1 ${popular ? "text-white/70" : "text-gray-500"}`}>
            {period}
          </span>
        )}
      </div>
      <ul className="space-y-3 mb-8">
        {features.map((feature) => (
          <li key={feature.text} className="flex items-start gap-3 text-sm">
            {feature.included ? (
              <Check
                className={`w-5 h-5 shrink-0 ${popular ? "text-white" : "text-green-500"}`}
              />
            ) : (
              <X
                className={`w-5 h-5 shrink-0 ${popular ? "text-white/40" : "text-gray-300"}`}
              />
            )}
            <span
              className={
                feature.included
                  ? popular
                    ? "text-white"
                    : "text-gray-700"
                  : popular
                    ? "text-white/40"
                    : "text-gray-400"
              }
            >
              {feature.text}
            </span>
          </li>
        ))}
      </ul>
      <a
        href={ctaHref}
        target="_blank"
        rel="noopener noreferrer"
        className={`block w-full py-3 rounded-lg text-center font-medium transition-colors ${
          popular
            ? "bg-white text-primary-600 hover:bg-gray-100"
            : "border border-primary-600 text-primary-600 hover:bg-primary-50"
        }`}
      >
        {ctaLabel}
      </a>
    </div>
  );
}
