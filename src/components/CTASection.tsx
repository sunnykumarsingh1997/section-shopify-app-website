import Link from "next/link";

interface CTASectionProps {
  title: string;
  description: string;
  primaryCTA: { label: string; href: string; external?: boolean };
  secondaryCTA?: { label: string; href: string };
  badges?: string[];
}

export default function CTASection({
  title,
  description,
  primaryCTA,
  secondaryCTA,
  badges,
}: CTASectionProps) {
  return (
    <section className="py-16 md:py-20 px-4">
      <div className="max-w-4xl mx-auto bg-primary-600 text-white rounded-2xl py-16 px-8 text-center">
        <h2 className="text-2xl md:text-3xl font-bold">{title}</h2>
        <p className="text-white/80 mt-4 max-w-xl mx-auto">{description}</p>
        {badges && badges.length > 0 && (
          <div className="flex flex-wrap justify-center gap-3 mt-6">
            {badges.map((badge) => (
              <span
                key={badge}
                className="inline-flex items-center px-3 py-1 bg-white/10 text-white/90 rounded-full text-sm"
              >
                {badge}
              </span>
            ))}
          </div>
        )}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-8">
          {primaryCTA.external ? (
            <a
              href={primaryCTA.href}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white text-primary-600 px-6 py-3 rounded-lg font-medium hover:bg-gray-100 transition-colors w-full sm:w-auto text-center"
            >
              {primaryCTA.label}
            </a>
          ) : (
            <Link
              href={primaryCTA.href}
              className="bg-white text-primary-600 px-6 py-3 rounded-lg font-medium hover:bg-gray-100 transition-colors w-full sm:w-auto text-center"
            >
              {primaryCTA.label}
            </Link>
          )}
          {secondaryCTA && (
            <Link
              href={secondaryCTA.href}
              className="border border-white/30 text-white px-6 py-3 rounded-lg font-medium hover:bg-white/10 transition-colors w-full sm:w-auto text-center"
            >
              {secondaryCTA.label}
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}
