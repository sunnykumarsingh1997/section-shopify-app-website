import type { Metadata } from "next";
import { BRAND } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: `Terms and conditions for using the ${BRAND.name} Shopify app.`,
};

const SECTIONS = [
  {
    id: "acceptance",
    title: "1. Acceptance of Terms",
    content: `By installing, accessing, or using the ${BRAND.name} application ("the App") or visiting our website, you agree to be bound by these Terms of Service. If you do not agree, please do not use our services. These terms constitute a legally binding agreement between you and ${BRAND.companyFull}.`,
  },
  {
    id: "service",
    title: "2. Description of Service",
    content: `${BRAND.name} provides a Shopify application that allows merchants to:`,
    list: [
      "Browse and import pre-built theme sections into their Shopify stores",
      "Access a library of landing page, pop-up, and theme section designs",
      "Customize imported sections through the Shopify theme editor",
      "Use editor tools, templates, and code snippets for section customization",
      "Manage imported sections across multiple store themes",
    ],
  },
  {
    id: "registration",
    title: "3. Account Registration",
    content:
      "To use the App, you must have an active Shopify store and authorize the App through Shopify's OAuth process. You are responsible for maintaining the security of your Shopify account and for all activities that occur under your account. You must provide accurate information during the authorization process.",
  },
  {
    id: "obligations",
    title: "4. User Obligations",
    content: "When using the App, you agree to:",
    list: [
      "Use the App only for lawful purposes and in compliance with Shopify's Terms of Service",
      "Not reverse-engineer, decompile, or attempt to extract the source code of any sections",
      "Not redistribute, resell, or share imported sections with third parties",
      "Not use the App in a way that could harm, disable, or impair our services",
      "Not attempt to gain unauthorized access to any part of our systems",
    ],
  },
  {
    id: "payment",
    title: "5. Payment Terms",
    content: null,
    subsections: [
      {
        title: "Pricing Plans",
        content:
          "We offer the following plans: Individual Sections (free base, pay per section), Basic Plan ($2.99/month), and Advanced Plan ($4.99/month). All prices are in USD and may be subject to applicable taxes.",
      },
      {
        title: "Billing",
        content:
          "All billing is handled through Shopify Billing. By subscribing to a paid plan, you authorize Shopify to charge your payment method on a recurring basis.",
      },
      {
        title: "Cancellation",
        content:
          "You may cancel your subscription at any time through the Shopify admin. Cancellation takes effect at the end of the current billing period. No refunds are provided for partial billing periods.",
      },
      {
        title: "Section Ownership",
        content:
          "Once a section is imported into your theme, it becomes part of your theme files. Imported sections remain in your theme even after uninstalling the App or canceling your subscription.",
      },
    ],
  },
  {
    id: "ip",
    title: "6. Intellectual Property",
    content: `All section designs, code, templates, and related materials are owned by ${BRAND.companyFull} and are protected by intellectual property laws. Upon purchase or subscription, we grant you a non-exclusive, non-transferable license to use the sections in your Shopify store(s). You retain all rights to your own content and customizations made to the sections.`,
  },
  {
    id: "liability",
    title: "7. Limitation of Liability",
    content: `To the maximum extent permitted by law, ${BRAND.companyFull} shall not be liable for any indirect, incidental, special, consequential, or punitive damages, including loss of profits, data, or goodwill, arising from your use of the App. Our total liability shall not exceed the amounts you have paid to us in the twelve (12) months preceding the claim.`,
  },
  {
    id: "warranty",
    title: "8. Disclaimer of Warranties",
    content:
      'The App is provided "as is" and "as available" without warranties of any kind, either express or implied, including but not limited to implied warranties of merchantability, fitness for a particular purpose, and non-infringement. We do not warrant that the App will be uninterrupted, error-free, or free from viruses or other harmful components.',
  },
  {
    id: "availability",
    title: "9. Service Availability and Modifications",
    content:
      "We reserve the right to modify, suspend, or discontinue any part of the App at any time, including adding or removing sections from the library, updating features, and changing pricing. We will provide reasonable notice of material changes through our website or email.",
  },
  {
    id: "termination",
    title: "10. Termination",
    content:
      "We may terminate or suspend your access to the App at any time for violation of these terms or for any other reason at our discretion. Upon termination, your right to use the App ceases immediately, but any sections already imported into your theme will remain functional.",
  },
  {
    id: "indemnification",
    title: "11. Indemnification",
    content: `You agree to indemnify and hold harmless ${BRAND.companyFull}, its officers, directors, employees, and agents from any claims, damages, losses, or expenses (including legal fees) arising from your use of the App, violation of these terms, or infringement of any third party's rights.`,
  },
  {
    id: "changes",
    title: "12. Changes to Terms",
    content:
      "We may update these Terms of Service from time to time. We will provide at least 30 days' notice of material changes by posting the updated terms on our website. Your continued use of the App after the effective date of the updated terms constitutes acceptance of the changes.",
  },
  {
    id: "governing-law",
    title: "13. Governing Law",
    content:
      "These Terms of Service shall be governed by and construed in accordance with the laws of India. Any disputes arising from these terms shall be resolved through binding arbitration in Jaipur, Rajasthan, India.",
  },
  {
    id: "contact",
    title: "14. Contact Information",
    content: `For questions about these Terms of Service, contact us at:\n\n${BRAND.supportEmail}\n\n${BRAND.companyFull}\nTranscorp Towers, Moti Doongri Rd\nJaipur, RJ 302004, India`,
  },
];

export default function TermsPage() {
  return (
    <>
      {/* Header */}
      <section className="bg-gradient-to-r from-primary-600 to-primary-700 text-white py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-3xl md:text-4xl font-bold">Terms of Service</h1>
          <p className="text-white/70 mt-3">Last updated: January 2026</p>
        </div>
      </section>

      {/* Table of Contents */}
      <section className="py-8 px-4 border-b border-gray-200">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-sm font-semibold text-gray-900 mb-3">Table of Contents</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-1">
            {SECTIONS.map((section) => (
              <a
                key={section.id}
                href={`#${section.id}`}
                className="text-sm text-primary-600 hover:text-primary-700 py-1"
              >
                {section.title}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="py-12 px-4">
        <div className="max-w-4xl mx-auto space-y-10">
          {SECTIONS.map((section) => (
            <div key={section.id} id={section.id}>
              <h2 className="text-xl font-bold text-gray-900 mb-3">{section.title}</h2>
              {section.content && (
                <p className="text-gray-600 text-sm leading-relaxed whitespace-pre-line">
                  {section.content}
                </p>
              )}
              {section.list && (
                <ul className="mt-3 space-y-2">
                  {section.list.map((item) => (
                    <li key={item} className="text-gray-600 text-sm flex items-start gap-2">
                      <span className="text-primary-600 mt-1">&#8226;</span>
                      {item}
                    </li>
                  ))}
                </ul>
              )}
              {section.subsections &&
                section.subsections.map((sub) => (
                  <div key={sub.title} className="mt-4">
                    <h3 className="font-semibold text-gray-800 text-sm mb-2">{sub.title}</h3>
                    <p className="text-gray-600 text-sm leading-relaxed">{sub.content}</p>
                  </div>
                ))}
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
