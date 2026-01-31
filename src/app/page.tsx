import {
  Layout,
  Palette,
  Grid3x3,
  Zap,
  Smartphone,
  Shield,
  Layers,
  Code,
  Eye,
} from "lucide-react";
import HeroSection from "@/components/HeroSection";
import FeatureCard from "@/components/FeatureCard";
import StepCard from "@/components/StepCard";
import SectionShowcase from "@/components/SectionShowcase";
import PricingCard from "@/components/PricingCard";
import CTASection from "@/components/CTASection";
import { BRAND } from "@/lib/constants";

export default function Home() {
  return (
    <>
      {/* Hero */}
      <HeroSection
        title="Transform Your Shopify Store with Ready-Made Sections"
        subtitle="Browse and import pre-built landing pages, pop-ups, and theme sections. Customize everything in the theme editor — no coding required."
        badges={["Free sections available", "No coding required", "Works with any theme"]}
        primaryCTA={{ label: "Install Free on Shopify", href: BRAND.shopifyUrl, external: true }}
        secondaryCTA={{ label: "See Features", href: "/features" }}
      >
        <div className="mt-12 max-w-2xl mx-auto">
          <div className="bg-gray-50 rounded-xl border border-gray-200 p-6 text-left">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-3 h-3 rounded-full bg-red-400" />
              <div className="w-3 h-3 rounded-full bg-yellow-400" />
              <div className="w-3 h-3 rounded-full bg-green-400" />
            </div>
            <div className="space-y-3">
              <div className="h-32 bg-gradient-to-r from-primary-100 to-primary-50 rounded-lg flex items-center justify-center">
                <div className="text-center">
                  <p className="text-primary-600 font-semibold">Professional Hero Section</p>
                  <p className="text-primary-400 text-sm mt-1">
                    Gradient overlay, animated text, and CTA buttons
                  </p>
                </div>
              </div>
              <div className="grid grid-cols-3 gap-2">
                <div className="h-16 bg-gray-100 rounded-lg" />
                <div className="h-16 bg-gray-100 rounded-lg" />
                <div className="h-16 bg-gray-100 rounded-lg" />
              </div>
            </div>
          </div>
        </div>
      </HeroSection>

      {/* Feature Grid */}
      <section className="py-16 md:py-20 bg-gray-50 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900">
              Everything You Need to Build Beautiful Stores
            </h2>
            <p className="text-gray-600 mt-3 max-w-xl mx-auto">
              A complete toolkit for creating stunning Shopify store pages without writing code.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <FeatureCard
              icon={<Layout className="w-6 h-6" />}
              title="Pre-Built Sections"
              description="Access a growing library of professionally designed sections ready to import into your store with one click."
            />
            <FeatureCard
              icon={<Palette className="w-6 h-6" />}
              title="Fully Customizable"
              description="Every section is fully editable through the Shopify theme editor. Change colors, text, images, and layout to match your brand."
            />
            <FeatureCard
              icon={<Grid3x3 className="w-6 h-6" />}
              title="Multiple Section Types"
              description="From landing pages to pop-ups to inline theme sections — find the perfect component for every part of your store."
            />
            <FeatureCard
              icon={<Zap className="w-6 h-6" />}
              title="Speed Optimized"
              description="Clean, lightweight code that keeps your store fast. Every section is built with performance as a top priority."
            />
            <FeatureCard
              icon={<Smartphone className="w-6 h-6" />}
              title="Mobile Responsive"
              description="All sections look perfect on every device. Responsive design is built in, not an afterthought."
            />
            <FeatureCard
              icon={<Shield className="w-6 h-6" />}
              title="Lifetime Access"
              description="Import once, use forever. Every section you add comes with lifetime access and free updates as we improve them."
            />
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 md:py-20 px-4">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900">
              Get Started in 3 Simple Steps
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <StepCard
              number={1}
              title="Install the App"
              description="Add Ecomdev Sections Hub to your Shopify store with one click. No configuration needed."
            />
            <StepCard
              number={2}
              title="Browse & Select"
              description="Explore our section library by category. Filter by landing pages, pop-ups, or theme sections to find exactly what you need."
            />
            <StepCard
              number={3}
              title="Import & Customize"
              description="Import any section directly into your theme editor. Customize colors, text, and layout to match your brand perfectly."
            />
          </div>
        </div>
      </section>

      {/* Section Type Showcases */}
      <section className="py-16 md:py-20 bg-gray-50 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900">
              Powerful Section Types for Every Need
            </h2>
            <p className="text-gray-600 mt-3 max-w-xl mx-auto">
              Build any type of page with our versatile section library.
            </p>
          </div>

          <div className="space-y-20">
            {/* Landing Pages */}
            <SectionShowcase
              icon={<Layout className="w-6 h-6" />}
              title="Landing Page Sections"
              description="Build stunning landing pages for product launches, promotions, and campaigns. Our landing page sections include hero banners, feature grids, testimonial blocks, and more — all designed to convert visitors into customers."
              features={[
                "Hero sections with gradient overlays and animations",
                "Feature grids and comparison layouts",
                "Testimonial and social proof blocks",
                "Call-to-action sections with buttons and forms",
              ]}
              demoContent={
                <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
                  <div className="h-40 bg-gradient-to-br from-primary-500 to-accent-500 rounded-lg flex items-center justify-center mb-4">
                    <p className="text-white font-semibold text-lg">Launch Your Product</p>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="h-20 bg-gray-100 rounded-lg" />
                    <div className="h-20 bg-gray-100 rounded-lg" />
                  </div>
                </div>
              }
            />

            {/* Pop-Ups */}
            <SectionShowcase
              icon={<Layers className="w-6 h-6" />}
              iconBgClass="bg-accent-50 text-accent-600"
              title="Pop-Up Sections"
              description="Engage visitors with professionally designed pop-ups for email capture, promotions, announcements, and more. Non-intrusive designs that convert without disrupting the shopping experience."
              features={[
                "Email capture and newsletter signup pop-ups",
                "Promotional offer and discount pop-ups",
                "Exit-intent and timed trigger options",
                "Customizable overlay and animation styles",
              ]}
              reversed
              demoContent={
                <div className="bg-gray-100 rounded-xl p-8 flex items-center justify-center min-h-[280px]">
                  <div className="bg-white rounded-xl shadow-xl p-6 max-w-sm w-full text-center">
                    <p className="text-xl font-bold text-gray-900">Get 15% Off</p>
                    <p className="text-gray-600 text-sm mt-2">Your First Order</p>
                    <div className="mt-4 flex gap-2">
                      <input
                        type="text"
                        placeholder="Enter your email"
                        className="flex-1 border border-gray-300 rounded-lg px-3 py-2 text-sm"
                        readOnly
                      />
                      <div className="bg-primary-600 text-white px-4 py-2 rounded-lg text-sm font-medium">
                        Claim
                      </div>
                    </div>
                  </div>
                </div>
              }
            />

            {/* Theme Sections */}
            <SectionShowcase
              icon={<Code className="w-6 h-6" />}
              title="Theme Sections"
              description="Enhance your existing theme with modular sections that integrate seamlessly. Add feature highlights, product showcases, FAQ blocks, image galleries, and more without touching code."
              features={[
                "Compatible with any Shopify theme",
                "Direct theme editor integration",
                "Drag-and-drop positioning",
                "Consistent styling with your existing theme",
              ]}
              demoContent={
                <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
                  <div className="space-y-3">
                    <div className="h-8 bg-gray-100 rounded w-3/4" />
                    <div className="grid grid-cols-3 gap-3">
                      <div className="bg-primary-50 rounded-lg p-4 text-center">
                        <div className="w-8 h-8 bg-primary-100 rounded-full mx-auto mb-2" />
                        <div className="h-3 bg-primary-100 rounded w-full" />
                      </div>
                      <div className="bg-primary-50 rounded-lg p-4 text-center">
                        <div className="w-8 h-8 bg-primary-100 rounded-full mx-auto mb-2" />
                        <div className="h-3 bg-primary-100 rounded w-full" />
                      </div>
                      <div className="bg-primary-50 rounded-lg p-4 text-center">
                        <div className="w-8 h-8 bg-primary-100 rounded-full mx-auto mb-2" />
                        <div className="h-3 bg-primary-100 rounded w-full" />
                      </div>
                    </div>
                    <div className="h-20 bg-gray-50 rounded-lg" />
                  </div>
                </div>
              }
            />

            {/* Editor & Templates */}
            <SectionShowcase
              icon={<Eye className="w-6 h-6" />}
              title="Editor & Templates"
              description="Use our built-in editor to fine-tune every detail. Start from a template or build from scratch using our snippet library. Preview changes in real time across desktop and mobile."
              features={[
                "Real-time live preview on desktop and mobile",
                "Template library for quick starts",
                "Custom code editor for advanced users",
                "Reusable snippet library",
              ]}
              reversed
              demoContent={
                <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
                  <div className="flex items-center gap-2 px-4 py-2 bg-gray-50 border-b border-gray-200">
                    <div className="w-2.5 h-2.5 rounded-full bg-red-400" />
                    <div className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
                    <div className="w-2.5 h-2.5 rounded-full bg-green-400" />
                    <span className="text-xs text-gray-400 ml-2">Theme Editor</span>
                  </div>
                  <div className="flex">
                    <div className="w-1/3 border-r border-gray-200 p-3 space-y-2">
                      <div className="h-3 bg-gray-200 rounded w-full" />
                      <div className="h-3 bg-gray-100 rounded w-3/4" />
                      <div className="h-6 bg-primary-100 rounded w-full mt-3" />
                      <div className="h-3 bg-gray-100 rounded w-full" />
                      <div className="h-6 bg-primary-100 rounded w-full" />
                    </div>
                    <div className="w-2/3 p-3">
                      <div className="h-24 bg-gradient-to-r from-primary-50 to-accent-50 rounded-lg mb-2" />
                      <div className="h-3 bg-gray-100 rounded w-2/3 mb-1" />
                      <div className="h-3 bg-gray-100 rounded w-1/2" />
                    </div>
                  </div>
                </div>
              }
            />
          </div>
        </div>
      </section>

      {/* Pricing Preview */}
      <section className="py-16 md:py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900">
              Simple, Transparent Pricing
            </h2>
            <p className="text-gray-600 mt-3">
              Start with free sections and upgrade when you need more.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <PricingCard
              name="Individual Sections"
              price="Free"
              period="/ pay per section"
              description="Perfect for merchants who need specific sections"
              features={[
                { text: "Browse the full section library", included: true },
                { text: "Purchase individual sections", included: true },
                { text: "Theme editor integration", included: true },
                { text: "Mobile responsive designs", included: true },
                { text: "Basic support", included: true },
                { text: "Lifetime access per section", included: true },
              ]}
              ctaLabel="Get Started Free"
              ctaHref={BRAND.shopifyUrl}
            />
            <PricingCard
              name="Advanced Plan"
              price="$4.99"
              period="/month"
              description="For growing stores that need the full library"
              popular
              features={[
                { text: "Access to all sections", included: true },
                { text: "All section types included", included: true },
                { text: "Priority support", included: true },
                { text: "Advanced editor tools", included: true },
                { text: "Custom code access", included: true },
                { text: "New sections as they launch", included: true },
              ]}
              ctaLabel="Start Advanced Plan"
              ctaHref={BRAND.shopifyUrl}
            />
          </div>
          <div className="text-center mt-8">
            <a
              href="/pricing"
              className="text-primary-600 text-sm font-medium hover:text-primary-700 transition-colors"
            >
              View detailed comparison &rarr;
            </a>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <CTASection
        title="Ready to Transform Your Store?"
        description="Join Shopify merchants using Ecomdev Sections Hub to build beautiful, high-converting stores without writing a single line of code."
        badges={["Free sections available", "No coding required", "Works with any theme"]}
        primaryCTA={{ label: "Install Free on Shopify", href: BRAND.shopifyUrl, external: true }}
        secondaryCTA={{ label: "View Features", href: "/features" }}
      />
    </>
  );
}
