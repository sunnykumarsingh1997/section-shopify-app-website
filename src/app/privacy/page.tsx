import type { Metadata } from "next";
import { BRAND } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Learn how ${BRAND.name} collects, uses, and protects your data.`,
};

const SECTIONS = [
  {
    id: "introduction",
    title: "1. Introduction",
    content: `This Privacy Policy describes how ${BRAND.companyFull} ("we," "us," or "our") collects, uses, and protects information when you use the ${BRAND.name} Shopify application ("the App") or visit our website. By using our services, you agree to the practices described in this policy.`,
  },
  {
    id: "values",
    title: "2. Our Privacy Principles",
    content: null,
    list: [
      "Your Data Belongs to You — We never claim ownership of your data.",
      "We Only Collect What We Need — Minimal data collection for app functionality.",
      "No Surprises — We're transparent about what we collect and why.",
      "Privacy Built In — Security and privacy are core to our development process.",
    ],
  },
  {
    id: "collection",
    title: "3. Information We Collect",
    content: null,
    subsections: [
      {
        title: "Information You Provide",
        items: [
          "Shopify store details (store name, URL) when you install the app",
          "Account information provided during Shopify OAuth authorization",
          "Support communications (emails, messages) when you contact us",
        ],
      },
      {
        title: "Information Collected Automatically",
        items: [
          "Device and browser information",
          "IP address and approximate location",
          "Usage data: which sections you browse, import, and customize",
          "App performance and error data",
        ],
      },
      {
        title: "What We NEVER Collect",
        items: [
          "Credit card numbers or payment details (handled entirely by Shopify)",
          "Personal data of your store's customers",
          "Passwords or authentication credentials",
        ],
      },
    ],
  },
  {
    id: "purpose",
    title: "4. Why We Process Personal Information",
    content: null,
    list: [
      "To provide the section import and customization service",
      "To communicate about your account and respond to support requests",
      "To improve the app, section library, and user experience",
      "To process billing through Shopify's payment system",
    ],
  },
  {
    id: "legal-basis",
    title: "5. Legal Basis for Processing",
    content:
      "We process personal information based on: (a) your consent when installing and using the app; (b) contract performance to deliver our services; (c) legitimate interests in improving our products; and (d) compliance with legal obligations.",
  },
  {
    id: "rights",
    title: "6. Your Rights",
    content: "You have the right to:",
    list: [
      "Access — Request a copy of the data we hold about you",
      "Correction — Request correction of inaccurate data",
      "Deletion — Request deletion of your data",
      "Data Portability — Receive your data in a portable format",
      "Objection — Object to specific types of processing",
      "Withdraw Consent — Withdraw your consent at any time",
    ],
  },
  {
    id: "sharing",
    title: "7. Data Sharing and Disclosure",
    content:
      "We may share data with trusted service providers (hosting, analytics) who assist in delivering our services. We may also disclose data when required by law or to protect our rights. We never sell your data to third parties.",
  },
  {
    id: "transfers",
    title: "8. International Data Transfers",
    content:
      "Your data may be transferred to and processed in countries outside your own. We use standard contractual clauses and encryption in transit to protect your data during international transfers.",
  },
  {
    id: "retention",
    title: "9. Data Retention",
    content: null,
    list: [
      "Account data: Retained while your app is installed, deleted within 30 days of uninstallation upon request",
      "Usage logs: Retained for up to 12 months for analytics",
      "Support tickets: Retained for up to 24 months after resolution",
    ],
  },
  {
    id: "security",
    title: "10. Security Measures",
    content:
      "We implement technical safeguards including encryption at rest and in transit, access controls, and regular security monitoring. Organizational measures include limited data access, employee training, and incident response procedures.",
  },
  {
    id: "cookies",
    title: "11. Cookies and Tracking",
    content: null,
    list: [
      "Essential cookies: Required for app functionality and authentication",
      "Analytics cookies: Used to understand usage patterns and improve the app",
      "You can control cookie preferences through your browser settings",
    ],
  },
  {
    id: "changes",
    title: "12. Changes to This Policy",
    content:
      "We may update this Privacy Policy from time to time. We will notify you of material changes by posting the updated policy on our website and, where appropriate, through email notification. Your continued use of the app after changes constitutes acceptance.",
  },
  {
    id: "contact",
    title: "13. Contact Us",
    content: `For general inquiries: ${BRAND.supportEmail}\nFor privacy-specific requests: ${BRAND.privacyEmail}\n\n${BRAND.companyFull}\nTranscorp Towers, Moti Doongri Rd\nJaipur, RJ 302004, India`,
  },
];

export default function PrivacyPage() {
  return (
    <>
      {/* Header */}
      <section className="bg-gradient-to-r from-primary-600 to-primary-700 text-white py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <span className="inline-flex items-center px-3 py-1 bg-white/10 rounded-full text-sm mb-4">
            GDPR Compliant
          </span>
          <h1 className="text-3xl md:text-4xl font-bold">Privacy Policy</h1>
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
                    <ul className="space-y-1.5">
                      {sub.items.map((item) => (
                        <li key={item} className="text-gray-600 text-sm flex items-start gap-2">
                          <span className="text-primary-600 mt-1">&#8226;</span>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
