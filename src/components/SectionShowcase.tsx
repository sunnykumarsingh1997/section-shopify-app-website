import { Check } from "lucide-react";
import { type ReactNode } from "react";

interface SectionShowcaseProps {
  icon: ReactNode;
  iconBgClass?: string;
  title: string;
  description: string;
  features: string[];
  demoContent: ReactNode;
  reversed?: boolean;
}

export default function SectionShowcase({
  icon,
  iconBgClass = "bg-primary-50 text-primary-600",
  title,
  description,
  features,
  demoContent,
  reversed,
}: SectionShowcaseProps) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
      <div className={reversed ? "lg:order-last" : ""}>
        <div
          className={`w-12 h-12 rounded-lg flex items-center justify-center mb-4 ${iconBgClass}`}
        >
          {icon}
        </div>
        <h3 className="text-2xl font-bold text-gray-900">{title}</h3>
        <p className="text-gray-600 mt-3 leading-relaxed">{description}</p>
        <ul className="mt-6 space-y-3">
          {features.map((feature) => (
            <li key={feature} className="flex items-start gap-3 text-sm text-gray-700">
              <Check className="w-5 h-5 text-green-500 shrink-0 mt-0.5" />
              {feature}
            </li>
          ))}
        </ul>
      </div>
      <div className={reversed ? "lg:order-first" : ""}>
        {demoContent}
      </div>
    </div>
  );
}
