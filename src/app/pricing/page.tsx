import type { Metadata } from "next";
import { Check, X } from "lucide-react";
import HeroSection from "@/components/HeroSection";
import PricingCard from "@/components/PricingCard";
import FAQItem from "@/components/FAQItem";
import { BRAND } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "Simple pricing plans for every store. Start free with individual sections or get full access with our subscription plans.",
};

const COMPARISON_ROWS = [
  { feature: "Section library access", individual: "Limited", basic: "Extended", advanced: "Full" },
  { feature: "All section types", individual: "Per purchase", basic: "Yes", advanced: "Yes" },
  { feature: "Theme editor integration", individual: "Yes", basic: "Yes", advanced: "Yes" },
  { feature: "Mobile responsive", individual: "Yes", basic: "Yes", advanced: "Yes" },
  { feature: "Landing page sections", individual: "Per purchase", basic: "Yes", advanced: "Yes" },
  { feature: "Pop-up sections", individual: "Per purchase", basic: "Yes", advanced: "Yes" },
  { feature: "Theme sections", individual: "Per purchase", basic: "Yes", advanced: "Yes" },
  { feature: "Editor tools", individual: "Basic", basic: "Standard", advanced: "Advanced" },
  { feature: "Custom code access", individual: "No", basic: "No", advanced: "Yes" },
  { feature: "Snippet library", individual: "No", basic: "No", advanced: "Yes" },
  { feature: "Template library", individual: "Limited", basic: "Standard", advanced: "Full" },
  { feature: "Support", individual: "Basic", basic: "Standard", advanced: "Priority" },
  { feature: "New sections", individual: "Purchase required", basic: "Included", advanced: "Day-one access" },
];

const FAQ_ITEMS = [
  {
    question: "Can I switch plans at any time?",
    answer:
      "Yes! You can upgrade or downgrade your plan at any time through the Shopify admin. Changes take effect immediately and billing is prorated automatically.",
  },
  {
    question: "What happens to my sections if I cancel?",
    answer:
      "Any sections you've already imported into your theme stay there permanently — they're part of your theme files. You'll only lose access to importing new sections from the library.",
  },
  {
    question: "What payment methods do you accept?",
    answer:
      "We accept all payment methods supported by Shopify Billing, including credit cards and PayPal in supported regions. All billing is handled securely through Shopify.",
  },
  {
    question: "Do you offer a free trial?",
    answer:
      "We offer a free tier that lets you browse the entire library and purchase individual sections. This way, you can see the quality of our sections before committing to a subscription plan.",
  },
];

function CellValue({ value }: { value: string }) {
  if (value === "Yes") {
    return <Check className="w-5 h-5 text-green-500 mx-auto" />;
  }
  if (value === "No") {
    return <X className="w-5 h-5 text-gray-300 mx-auto" />;
  }
  return <span className="text-sm text-gray-600">{value}</span>;
}

export default function PricingPage() {
  return (
    <>
      <HeroSection
        title="Simple, Transparent Pricing"
        subtitle="Start with free sections and upgrade when you need more. No hidden fees, no surprises."
      />

      {/* Plan Cards */}
      <section className="px-4 pb-16 md:pb-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          <PricingCard
            name="Individual Sections"
            price="Free"
            period="/ pay per section"
            description="Perfect for getting started"
            features={[
              { text: "Browse full section library", included: true },
              { text: "Purchase individual sections", included: true },
              { text: "Theme editor integration", included: true },
              { text: "Mobile responsive sections", included: true },
              { text: "Basic support", included: true },
              { text: "Lifetime access per purchase", included: true },
              { text: "Full library access", included: false },
              { text: "Priority support", included: false },
              { text: "Advanced editor tools", included: false },
            ]}
            ctaLabel="Get Started Free"
            ctaHref={BRAND.shopifyUrl}
          />
          <PricingCard
            name="Basic Plan"
            price="$2.99"
            period="/month"
            description="For stores building out their design"
            features={[
              { text: "Extended section library access", included: true },
              { text: "All section types", included: true },
              { text: "Theme editor integration", included: true },
              { text: "Mobile responsive sections", included: true },
              { text: "Standard support", included: true },
              { text: "Regular new sections", included: true },
              { text: "Advanced editor tools", included: false },
              { text: "Custom code access", included: false },
              { text: "Priority support", included: false },
            ]}
            ctaLabel="Start Basic Plan"
            ctaHref={BRAND.shopifyUrl}
          />
          <PricingCard
            name="Advanced Plan"
            price="$4.99"
            period="/month"
            description="For growing businesses"
            popular
            features={[
              { text: "Access to all sections", included: true },
              { text: "All section types included", included: true },
              { text: "Advanced editor tools", included: true },
              { text: "Custom code access", included: true },
              { text: "Priority support", included: true },
              { text: "New sections on launch day", included: true },
              { text: "Snippet library access", included: true },
              { text: "Template customization", included: true },
              { text: "Everything in Basic", included: true },
            ]}
            ctaLabel="Start Advanced Plan"
            ctaHref={BRAND.shopifyUrl}
          />
        </div>
      </section>

      {/* Feature Comparison Table */}
      <section className="py-16 md:py-20 bg-gray-50 px-4">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 text-center mb-12">
            Feature Comparison
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full bg-white rounded-xl border border-gray-200 overflow-hidden">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left p-4 text-sm font-semibold text-gray-900 w-1/4">
                    Feature
                  </th>
                  <th className="p-4 text-sm font-semibold text-gray-900 text-center">
                    Individual
                  </th>
                  <th className="p-4 text-sm font-semibold text-gray-900 text-center">
                    Basic
                  </th>
                  <th className="p-4 text-sm font-semibold text-primary-600 text-center">
                    Advanced
                  </th>
                </tr>
              </thead>
              <tbody>
                {COMPARISON_ROWS.map((row, i) => (
                  <tr
                    key={row.feature}
                    className={i < COMPARISON_ROWS.length - 1 ? "border-b border-gray-100" : ""}
                  >
                    <td className="p-4 text-sm text-gray-700">{row.feature}</td>
                    <td className="p-4 text-center">
                      <CellValue value={row.individual} />
                    </td>
                    <td className="p-4 text-center">
                      <CellValue value={row.basic} />
                    </td>
                    <td className="p-4 text-center bg-primary-50/30">
                      <CellValue value={row.advanced} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 md:py-20 px-4">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 text-center mb-12">
            Frequently Asked Questions
          </h2>
          <div className="space-y-4">
            {FAQ_ITEMS.map((item) => (
              <FAQItem key={item.question} question={item.question} answer={item.answer} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
