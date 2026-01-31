import type { Metadata } from "next";
import {
  Layout,
  Layers,
  Code,
  Palette,
  Image as ImageIcon,
  Type,
  Monitor,
  Eye,
} from "lucide-react";
import HeroSection from "@/components/HeroSection";

export const metadata: Metadata = {
  title: "User Guide",
  description:
    "Learn how to install, browse, import, and customize sections for your Shopify store. Step-by-step guide with examples.",
};

export default function GuidePage() {
  return (
    <>
      <HeroSection
        title="How to Use Ecomdev Sections Hub"
        subtitle="A complete guide to browsing, importing, and customizing sections for your Shopify store."
      />

      {/* Quick Navigation */}
      <section className="px-4 pb-12">
        <div className="max-w-4xl mx-auto">
          <div className="flex flex-wrap gap-3 justify-center">
            {[
              { label: "Dashboard Overview", href: "#dashboard" },
              { label: "Importing Sections", href: "#importing" },
              { label: "Section Types", href: "#types" },
              { label: "Customizing", href: "#customizing" },
              { label: "Live Examples", href: "#examples" },
            ].map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="px-4 py-2 bg-primary-50 text-primary-700 rounded-full text-sm font-medium hover:bg-primary-100 transition-colors"
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Dashboard Overview */}
      <section id="dashboard" className="py-12 md:py-16 bg-gray-50 px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Your Dashboard</h2>
          <p className="text-gray-600 mb-8">
            The dashboard is your command center for managing all your imported sections and
            browsing the library.
          </p>

          <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm mb-8">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-2.5 h-2.5 rounded-full bg-red-400" />
              <div className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
              <div className="w-2.5 h-2.5 rounded-full bg-green-400" />
              <span className="text-xs text-gray-400 ml-2">Sections Hub Dashboard</span>
            </div>
            <div className="flex gap-4 mb-4">
              <div className="px-3 py-1 bg-primary-600 text-white text-xs rounded-lg">
                All Sections
              </div>
              <div className="px-3 py-1 bg-gray-100 text-gray-600 text-xs rounded-lg">
                Landing Pages
              </div>
              <div className="px-3 py-1 bg-gray-100 text-gray-600 text-xs rounded-lg">
                Pop-Ups
              </div>
              <div className="px-3 py-1 bg-gray-100 text-gray-600 text-xs rounded-lg">
                Theme Sections
              </div>
            </div>
            <div className="grid grid-cols-3 gap-3">
              {[1, 2, 3].map((i) => (
                <div key={i} className="border border-gray-200 rounded-lg p-3">
                  <div className="h-20 bg-gradient-to-br from-primary-50 to-gray-50 rounded mb-2" />
                  <div className="h-3 bg-gray-200 rounded w-3/4 mb-1" />
                  <div className="h-2 bg-gray-100 rounded w-1/2" />
                </div>
              ))}
            </div>
          </div>

          <div className="bg-primary-50 border-l-4 border-primary-600 p-4 rounded-r-lg">
            <p className="text-sm text-primary-800">
              <strong>Pro tip:</strong> Use the search bar and category filters to quickly find the
              perfect section for your needs.
            </p>
          </div>
        </div>
      </section>

      {/* Importing Sections */}
      <section id="importing" className="py-12 md:py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold text-gray-900 mb-8">
            Importing Sections — Step by Step
          </h2>

          <div className="space-y-12">
            {/* Step 1 */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-8 h-8 bg-primary-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                    1
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900">Browse the Library</h3>
                </div>
                <p className="text-gray-600 text-sm leading-relaxed">
                  Open the Sections Hub app from your Shopify admin. Browse the full library of
                  available sections. Use the category tabs to filter by Landing Pages, Pop-Ups, or
                  Theme Sections. Use the search bar to find sections by name or keyword.
                </p>
              </div>
              <div className="bg-gray-50 rounded-xl border border-gray-200 p-4">
                <div className="flex gap-2 mb-3">
                  <div className="flex-1 h-8 bg-white border border-gray-200 rounded-lg px-3 flex items-center">
                    <span className="text-xs text-gray-400">Search sections...</span>
                  </div>
                  <div className="h-8 px-3 bg-primary-600 text-white text-xs rounded-lg flex items-center">
                    Search
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="bg-white border border-gray-200 rounded-lg p-2">
                      <div className="h-12 bg-primary-50 rounded mb-1" />
                      <div className="h-2 bg-gray-200 rounded w-3/4" />
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Step 2 */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-8 h-8 bg-primary-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                    2
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900">Preview & Select</h3>
                </div>
                <p className="text-gray-600 text-sm leading-relaxed">
                  Click on any section to see a detailed preview. Review the design, check desktop
                  and mobile previews, and read the description to make sure it fits your needs.
                  When you&apos;re ready, click &quot;Import to Theme&quot;.
                </p>
              </div>
              <div className="bg-gray-50 rounded-xl border border-gray-200 p-4">
                <div className="h-32 bg-gradient-to-br from-primary-100 to-accent-100 rounded-lg mb-3" />
                <div className="flex justify-between items-center">
                  <div>
                    <div className="h-3 bg-gray-300 rounded w-32 mb-1" />
                    <div className="h-2 bg-gray-200 rounded w-20" />
                  </div>
                  <div className="bg-primary-600 text-white text-xs px-3 py-1.5 rounded-lg">
                    Import to Theme
                  </div>
                </div>
              </div>
            </div>

            {/* Step 3 */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-8 h-8 bg-primary-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                    3
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900">
                    Customize in Theme Editor
                  </h3>
                </div>
                <p className="text-gray-600 text-sm leading-relaxed">
                  After importing, the section appears in your Shopify theme editor. Customize all
                  content — text, images, colors, spacing, and layout — using the familiar theme
                  editor controls. No code editing needed.
                </p>
              </div>
              <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
                <div className="flex items-center gap-1.5 px-3 py-2 bg-gray-50 border-b border-gray-200">
                  <div className="w-2 h-2 rounded-full bg-red-400" />
                  <div className="w-2 h-2 rounded-full bg-yellow-400" />
                  <div className="w-2 h-2 rounded-full bg-green-400" />
                </div>
                <div className="flex">
                  <div className="w-1/3 border-r border-gray-200 p-2 space-y-1.5">
                    <div className="h-3 bg-gray-200 rounded w-3/4" />
                    <div className="h-5 bg-primary-100 rounded w-full" />
                    <div className="h-3 bg-gray-100 rounded w-full" />
                    <div className="h-5 bg-primary-100 rounded w-full" />
                  </div>
                  <div className="w-2/3 p-2">
                    <div className="h-16 bg-gradient-to-r from-primary-50 to-accent-50 rounded mb-1" />
                    <div className="h-2 bg-gray-100 rounded w-2/3" />
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-primary-50 border-l-4 border-primary-600 p-4 rounded-r-lg mt-8">
            <p className="text-sm text-primary-800">
              <strong>Pro tip:</strong> Click &quot;Preview&quot; in the theme editor to see exactly how
              your section will look before publishing.
            </p>
          </div>
        </div>
      </section>

      {/* Section Types */}
      <section id="types" className="py-12 md:py-16 bg-gray-50 px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold text-gray-900 mb-8">Section Types Explained</h2>

          <div className="space-y-8">
            {/* Landing Pages */}
            <div className="bg-white rounded-xl border border-gray-200 p-6">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 bg-primary-50 rounded-lg flex items-center justify-center text-primary-600">
                  <Layout className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900">Landing Page Sections</h3>
              </div>
              <p className="text-gray-600 text-sm leading-relaxed mb-4">
                Full-page components designed for product launches, campaigns, and marketing pages.
                Includes hero banners, feature showcases, testimonials, CTAs, and more.
              </p>
              <div className="flex flex-wrap gap-2">
                {[
                  "Product launch pages",
                  "Seasonal campaigns",
                  "Marketing funnels",
                  "Brand story pages",
                ].map((uc) => (
                  <span
                    key={uc}
                    className="px-2 py-1 bg-primary-50 text-primary-700 rounded text-xs"
                  >
                    {uc}
                  </span>
                ))}
              </div>
              <div className="bg-gray-50 p-3 rounded-lg mt-4">
                <p className="text-xs text-gray-500">
                  <strong>Tip:</strong> Combine multiple landing page sections to build a complete
                  page.
                </p>
              </div>
            </div>

            {/* Pop-Ups */}
            <div className="bg-white rounded-xl border border-gray-200 p-6">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 bg-accent-50 rounded-lg flex items-center justify-center text-accent-600">
                  <Layers className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900">Pop-Up Sections</h3>
              </div>
              <p className="text-gray-600 text-sm leading-relaxed mb-4">
                Overlay components that appear on top of your existing pages. Perfect for email
                capture, announcements, discount offers, and important notifications.
              </p>
              <div className="flex flex-wrap gap-2">
                {[
                  "Email newsletter signup",
                  "Promotional discounts",
                  "Store announcements",
                  "Exit-intent engagement",
                ].map((uc) => (
                  <span
                    key={uc}
                    className="px-2 py-1 bg-accent-50 text-accent-700 rounded text-xs"
                  >
                    {uc}
                  </span>
                ))}
              </div>
              <div className="bg-gray-50 p-3 rounded-lg mt-4">
                <p className="text-xs text-gray-500">
                  <strong>Tip:</strong> Keep pop-up content concise — a clear headline, brief
                  message, and one strong CTA.
                </p>
              </div>
            </div>

            {/* Theme Sections */}
            <div className="bg-white rounded-xl border border-gray-200 p-6">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 bg-primary-50 rounded-lg flex items-center justify-center text-primary-600">
                  <Code className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900">Theme Sections</h3>
              </div>
              <p className="text-gray-600 text-sm leading-relaxed mb-4">
                Modular components that integrate inline with your existing theme. Add them
                anywhere in your page layout using the theme editor&apos;s drag-and-drop interface.
              </p>
              <div className="flex flex-wrap gap-2">
                {[
                  "Feature highlight blocks",
                  "Image galleries",
                  "FAQ accordions",
                  "Product showcase grids",
                ].map((uc) => (
                  <span
                    key={uc}
                    className="px-2 py-1 bg-primary-50 text-primary-700 rounded text-xs"
                  >
                    {uc}
                  </span>
                ))}
              </div>
              <div className="bg-gray-50 p-3 rounded-lg mt-4">
                <p className="text-xs text-gray-500">
                  <strong>Tip:</strong> Theme sections work with any Shopify theme — free or paid.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Customizing Sections */}
      <section id="customizing" className="py-12 md:py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Making Sections Your Own</h2>
          <p className="text-gray-600 mb-8">
            Every section is fully customizable through the Shopify theme editor. Here&apos;s what
            you can change:
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              {
                icon: <Type className="w-5 h-5" />,
                title: "Text & Content",
                desc: "Headlines, descriptions, button labels, links",
              },
              {
                icon: <Palette className="w-5 h-5" />,
                title: "Colors & Styling",
                desc: "Background, text, accent colors, gradients",
              },
              {
                icon: <ImageIcon className="w-5 h-5" />,
                title: "Images & Media",
                desc: "Upload images, set alt text, choose sizes",
              },
              {
                icon: <Layout className="w-5 h-5" />,
                title: "Layout & Spacing",
                desc: "Padding, margins, column widths, alignment",
              },
              {
                icon: <Monitor className="w-5 h-5" />,
                title: "Visibility",
                desc: "Show/hide on desktop or mobile",
              },
              {
                icon: <Eye className="w-5 h-5" />,
                title: "Live Preview",
                desc: "See changes in real time before publishing",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="flex items-start gap-3 bg-white border border-gray-200 rounded-xl p-4"
              >
                <div className="w-10 h-10 bg-primary-50 rounded-lg flex items-center justify-center text-primary-600 shrink-0">
                  {item.icon}
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 text-sm">{item.title}</h3>
                  <p className="text-gray-500 text-sm mt-0.5">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="bg-primary-50 border-l-4 border-primary-600 p-4 rounded-r-lg mt-8">
            <p className="text-sm text-primary-800">
              <strong>Pro tip:</strong> Use your brand&apos;s color palette consistently across all
              sections for a cohesive store design.
            </p>
          </div>
        </div>
      </section>

      {/* Live Examples */}
      <section id="examples" className="py-12 md:py-16 bg-gray-50 px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold text-gray-900 mb-8">Live Examples</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              {
                title: "Hero Section with Video Background",
                desc: "Full-width hero with overlay text and CTA button, imported and customized in under 5 minutes.",
                gradient: "from-primary-400 to-primary-600",
              },
              {
                title: "Product Feature Grid",
                desc: "3-column feature grid highlighting product benefits with icons and descriptions.",
                gradient: "from-accent-400 to-accent-600",
              },
              {
                title: "Email Capture Pop-Up",
                desc: "Centered pop-up with discount offer and email signup form.",
                gradient: "from-primary-500 to-accent-500",
              },
              {
                title: "FAQ Accordion Section",
                desc: "Expandable FAQ section with customizable questions and answers.",
                gradient: "from-accent-500 to-primary-500",
              },
            ].map((example) => (
              <div
                key={example.title}
                className="bg-white rounded-xl border border-gray-200 overflow-hidden"
              >
                <div
                  className={`h-36 bg-gradient-to-br ${example.gradient} flex items-center justify-center`}
                >
                  <p className="text-white font-medium text-sm px-4 text-center">
                    {example.title}
                  </p>
                </div>
                <div className="p-4">
                  <h3 className="font-semibold text-gray-900 text-sm">{example.title}</h3>
                  <p className="text-gray-500 text-sm mt-1">{example.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
