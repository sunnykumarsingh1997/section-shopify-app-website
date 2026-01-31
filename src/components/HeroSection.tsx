import Link from "next/link";

interface HeroSectionProps {
  title: string;
  subtitle: string;
  primaryCTA?: { label: string; href: string; external?: boolean };
  secondaryCTA?: { label: string; href: string };
  badges?: string[];
  children?: React.ReactNode;
}

export default function HeroSection({
  title,
  subtitle,
  primaryCTA,
  secondaryCTA,
  badges,
  children,
}: HeroSectionProps) {
  return (
    <section className="py-16 md:py-24 px-4">
      <div className="max-w-4xl mx-auto text-center">
        {badges && badges.length > 0 && (
          <div className="flex flex-wrap justify-center gap-3 mb-8">
            {badges.map((badge) => (
              <span
                key={badge}
                className="inline-flex items-center px-3 py-1 bg-primary-50 text-primary-700 rounded-full text-sm font-medium"
              >
                {badge}
              </span>
            ))}
          </div>
        )}
        <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 leading-tight">
          {title}
        </h1>
        <p className="text-lg md:text-xl text-gray-600 mt-6 max-w-2xl mx-auto">{subtitle}</p>
        {(primaryCTA || secondaryCTA) && (
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-8">
            {primaryCTA &&
              (primaryCTA.external ? (
                <a
                  href={primaryCTA.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-primary-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-primary-700 transition-colors w-full sm:w-auto text-center"
                >
                  {primaryCTA.label}
                </a>
              ) : (
                <Link
                  href={primaryCTA.href}
                  className="bg-primary-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-primary-700 transition-colors w-full sm:w-auto text-center"
                >
                  {primaryCTA.label}
                </Link>
              ))}
            {secondaryCTA && (
              <Link
                href={secondaryCTA.href}
                className="border border-gray-300 text-gray-700 px-6 py-3 rounded-lg font-medium hover:bg-gray-50 transition-colors w-full sm:w-auto text-center"
              >
                {secondaryCTA.label}
              </Link>
            )}
          </div>
        )}
        {children}
      </div>
    </section>
  );
}
