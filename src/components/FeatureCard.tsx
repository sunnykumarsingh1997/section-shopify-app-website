import { type ReactNode } from "react";

interface FeatureCardProps {
  icon: ReactNode;
  title: string;
  description: string;
}

export default function FeatureCard({ icon, title, description }: FeatureCardProps) {
  return (
    <div className="p-6 bg-white border border-gray-200 rounded-xl hover:shadow-lg transition-shadow">
      <div className="w-12 h-12 bg-primary-50 rounded-lg flex items-center justify-center text-primary-600">
        {icon}
      </div>
      <h3 className="text-lg font-semibold text-gray-900 mt-4">{title}</h3>
      <p className="text-gray-600 mt-2 text-sm leading-relaxed">{description}</p>
    </div>
  );
}
