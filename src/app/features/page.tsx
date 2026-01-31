import type { Metadata } from "next";
import {
  Layout,
  Layers,
  Megaphone,
  Code,
  Grid3x3,
  Smartphone,
  Zap,
  Shield,
  Clock,
  RefreshCw,
  Search,
} from "lucide-react";
import HeroSection from "@/components/HeroSection";
import SectionShowcase from "@/components/SectionShowcase";
import FeatureCard from "@/components/FeatureCard";
import CTASection from "@/components/CTASection";
import { BRAND } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Features",
  description:
    "Explore all features: pre-built sections, landing pages, pop-ups, theme sections, editor tools, templates, and more.",
};

export default function FeaturesPage() {
  return (
    <>
      <HeroSection
        title="Powerful Features for Every Store"
        subtitle="Everything you need to build stunning store pages, engage customers, and boost conversions — all without writing code."
        primaryCTA={{ label: "Install Free on Shopify", href: BRAND.shopifyUrl, external: true }}
        secondaryCTA={{ label: "View Pricing", href: "/pricing" }}
      />

      {/* 6 Feature Showcases */}
      <section className="py-16 md:py-20 px-4">
        <div className="max-w-7xl mx-auto space-y-24">
          {/* 1. Pre-Built Section Library */}
          <SectionShowcase
            icon={<Layout className="w-6 h-6" />}
            title="Pre-Built Section Library"
            description="Access a curated library of professionally designed Shopify sections. Each section is crafted by experienced developers and designers to look great and convert visitors into customers. Simply browse, select, and import."
            features={[
              "Growing library of professionally designed sections",
              "One-click import into any Shopify theme",
              "Categorized by type: landing pages, pop-ups, theme sections",
              "Regular additions of new sections",
            ]}
            demoContent={
              <div className="grid grid-cols-2 gap-3">
                {["Hero Banner", "Feature Grid", "Testimonials", "FAQ Block"].map((label) => (
                  <div
                    key={label}
                    className="bg-gray-50 border border-gray-200 rounded-lg p-4 text-center"
                  >
                    <div className="h-20 bg-gradient-to-br from-primary-50 to-primary-100 rounded-lg mb-2" />
                    <p className="text-sm text-gray-600 font-medium">{label}</p>
                  </div>
                ))}
              </div>
            }
          />

          {/* 2. Landing Page Builder */}
          <SectionShowcase
            icon={<Layers className="w-6 h-6" />}
            iconBgClass="bg-accent-50 text-accent-600"
            title="Landing Page Builder"
            description="Create complete landing pages for product launches, seasonal campaigns, and marketing funnels. Our landing page sections work together seamlessly to build pages that drive real results."
            features={[
              "Hero banners with dynamic content",
              "Product showcase and comparison sections",
              "Testimonial and review blocks",
              "Multi-section page assembly",
            ]}
            reversed
            demoContent={
              <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
                <div className="h-32 bg-gradient-to-r from-accent-400 to-primary-400 rounded-lg mb-3 flex items-center justify-center">
                  <p className="text-white font-semibold">Hero Banner</p>
                </div>
                <div className="grid grid-cols-3 gap-2 mb-3">
                  <div className="h-16 bg-gray-100 rounded" />
                  <div className="h-16 bg-gray-100 rounded" />
                  <div className="h-16 bg-gray-100 rounded" />
                </div>
                <div className="h-12 bg-primary-50 rounded-lg" />
              </div>
            }
          />

          {/* 3. Pop-Up Sections */}
          <SectionShowcase
            icon={<Megaphone className="w-6 h-6" />}
            title="Pop-Up Sections"
            description="Capture attention and drive action with professionally designed pop-ups. From email capture to promotional offers, our pop-up sections help you engage visitors at the right moment."
            features={[
              "Email capture with customizable forms",
              "Promotional and discount pop-ups",
              "Announcement and update notices",
              "Clean, non-intrusive designs",
            ]}
            demoContent={
              <div className="bg-gray-100 rounded-xl p-8 flex items-center justify-center min-h-[260px]">
                <div className="bg-white rounded-xl shadow-xl p-6 max-w-xs w-full text-center">
                  <div className="w-10 h-10 bg-primary-100 rounded-full mx-auto mb-3 flex items-center justify-center">
                    <Megaphone className="w-5 h-5 text-primary-600" />
                  </div>
                  <p className="font-bold text-gray-900">Special Offer!</p>
                  <p className="text-gray-500 text-sm mt-1">Get 20% off today</p>
                  <div className="mt-4 bg-primary-600 text-white py-2 rounded-lg text-sm font-medium">
                    Shop Now
                  </div>
                </div>
              </div>
            }
          />

          {/* 4. Theme Editor Integration */}
          <SectionShowcase
            icon={<Code className="w-6 h-6" />}
            iconBgClass="bg-accent-50 text-accent-600"
            title="Theme Editor Integration"
            description="Every section integrates directly with the Shopify theme editor. Customize text, colors, images, spacing, and layout without ever leaving the familiar editor interface. What you see is what your customers see."
            features={[
              "Direct Shopify theme editor customization",
              "Real-time preview of all changes",
              "No coding or developer needed",
              "Works with every Shopify theme",
            ]}
            reversed
            demoContent={
              <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
                <div className="flex items-center gap-2 px-4 py-2 bg-gray-50 border-b border-gray-200">
                  <div className="w-2.5 h-2.5 rounded-full bg-red-400" />
                  <div className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
                  <div className="w-2.5 h-2.5 rounded-full bg-green-400" />
                  <span className="text-xs text-gray-400 ml-2">Shopify Theme Editor</span>
                </div>
                <div className="flex min-h-[200px]">
                  <div className="w-2/5 border-r border-gray-200 p-3 space-y-2">
                    <div className="h-4 bg-gray-200 rounded w-2/3" />
                    <div className="space-y-1.5 mt-2">
                      <div className="h-3 bg-gray-100 rounded w-full" />
                      <div className="h-6 bg-primary-100 rounded w-full" />
                      <div className="h-3 bg-gray-100 rounded w-full" />
                      <div className="h-6 bg-primary-100 rounded w-full" />
                      <div className="h-3 bg-gray-100 rounded w-3/4" />
                    </div>
                  </div>
                  <div className="w-3/5 p-3">
                    <div className="h-20 bg-gradient-to-r from-primary-50 to-accent-50 rounded-lg mb-2" />
                    <div className="space-y-1">
                      <div className="h-3 bg-gray-100 rounded w-3/4" />
                      <div className="h-3 bg-gray-100 rounded w-1/2" />
                    </div>
                  </div>
                </div>
              </div>
            }
          />

          {/* 5. Templates & Snippets */}
          <SectionShowcase
            icon={<Grid3x3 className="w-6 h-6" />}
            title="Templates & Snippets"
            description="Start from a template and make it yours, or use our snippet library to build completely custom sections. For advanced users, our custom code editor gives full control over every detail."
            features={[
              "Template library for quick starts",
              "Reusable code snippet library",
              "Custom code editor for advanced users",
              "Save and reuse your own templates",
            ]}
            demoContent={
              <div className="grid grid-cols-2 gap-3">
                {["Minimal Hero", "Product Grid", "FAQ Section", "CTA Banner"].map((t) => (
                  <div
                    key={t}
                    className="bg-white border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow cursor-pointer"
                  >
                    <div className="h-16 bg-gradient-to-br from-gray-50 to-primary-50 rounded mb-2" />
                    <p className="text-xs font-medium text-gray-700">{t}</p>
                    <p className="text-xs text-gray-400">Template</p>
                  </div>
                ))}
              </div>
            }
          />

          {/* 6. Mobile-First Responsive */}
          <SectionShowcase
            icon={<Smartphone className="w-6 h-6" />}
            iconBgClass="bg-accent-50 text-accent-600"
            title="Mobile-First Responsive Design"
            description="Every section is designed mobile-first, ensuring a flawless experience on phones, tablets, and desktops. Responsive behavior is built into the code — not patched on as an afterthought."
            features={[
              "Optimized for all screen sizes",
              "Touch-friendly interactive elements",
              "Fast loading on mobile networks",
              "Test with built-in mobile preview",
            ]}
            reversed
            demoContent={
              <div className="flex items-end justify-center gap-4">
                <div className="w-16 bg-white border-2 border-gray-200 rounded-lg p-1.5 shadow-sm">
                  <div className="h-28 bg-gradient-to-b from-primary-50 to-white rounded" />
                </div>
                <div className="w-28 bg-white border-2 border-gray-200 rounded-xl p-2 shadow-sm">
                  <div className="h-40 bg-gradient-to-b from-primary-50 to-white rounded-lg" />
                </div>
                <div className="w-48 bg-white border-2 border-gray-200 rounded-xl p-2 shadow-sm">
                  <div className="h-32 bg-gradient-to-b from-primary-50 to-white rounded-lg" />
                </div>
              </div>
            }
          />
        </div>
      </section>

      {/* More Features Grid */}
      <section className="py-16 md:py-20 bg-gray-50 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900">
              More Powerful Features
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            <FeatureCard
              icon={<Zap className="w-6 h-6" />}
              title="Speed Optimized"
              description="Clean, lightweight code that loads fast. Every section is optimized for Core Web Vitals and page speed."
            />
            <FeatureCard
              icon={<Shield className="w-6 h-6" />}
              title="Any Theme Compatible"
              description="Works with every Shopify theme out of the box. Free themes, premium themes, custom themes — all supported."
            />
            <FeatureCard
              icon={<Clock className="w-6 h-6" />}
              title="Lifetime Access"
              description="Import once, use forever. Your sections stay in your theme even if you uninstall the app."
            />
            <FeatureCard
              icon={<RefreshCw className="w-6 h-6" />}
              title="Regular Updates"
              description="New sections added regularly. Your library grows over time with fresh designs and improved components."
            />
            <FeatureCard
              icon={<Search className="w-6 h-6" />}
              title="Easy Search & Filter"
              description="Find exactly what you need with category filtering and search. Browse by type, style, or purpose."
            />
          </div>
        </div>
      </section>

      <CTASection
        title="Ready to Get Started?"
        description="Join Shopify merchants using Ecomdev Sections Hub to build stunning stores effortlessly."
        primaryCTA={{ label: "Install Free on Shopify", href: BRAND.shopifyUrl, external: true }}
        secondaryCTA={{ label: "View Pricing", href: "/pricing" }}
      />
    </>
  );
}
