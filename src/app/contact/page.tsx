import type { Metadata } from "next";
import { Mail, Shield, Clock } from "lucide-react";
import HeroSection from "@/components/HeroSection";
import ContactForm from "@/components/ContactForm";
import { BRAND } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with our support team. We're here to help with questions, technical support, and feature requests.",
};

const CONTACT_CARDS = [
  {
    icon: <Mail className="w-6 h-6" />,
    iconBg: "bg-primary-50 text-primary-600",
    title: "Email Support",
    description: "For general inquiries and technical support",
    value: BRAND.supportEmail,
  },
  {
    icon: <Shield className="w-6 h-6" />,
    iconBg: "bg-accent-50 text-accent-600",
    title: "Privacy Requests",
    description: "For data access, deletion, or privacy questions",
    value: BRAND.privacyEmail,
  },
  {
    icon: <Clock className="w-6 h-6" />,
    iconBg: "bg-primary-50 text-primary-600",
    title: "Response Time",
    description:
      "We typically respond within 24-48 hours during business days. Advanced plan customers receive priority support.",
    value: null,
  },
];

export default function ContactPage() {
  return (
    <>
      <HeroSection
        title="Get in Touch"
        subtitle="Have a question or need help? We're here for you. Send us a message and we'll respond as quickly as possible."
      />

      {/* Contact Info Cards */}
      <section className="px-4 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {CONTACT_CARDS.map((card) => (
            <div
              key={card.title}
              className="bg-white border border-gray-200 rounded-xl p-6 text-center"
            >
              <div
                className={`w-12 h-12 rounded-lg flex items-center justify-center mx-auto ${card.iconBg}`}
              >
                {card.icon}
              </div>
              <h3 className="font-semibold text-gray-900 mt-4">{card.title}</h3>
              <p className="text-gray-500 text-sm mt-2">{card.description}</p>
              {card.value && (
                <a
                  href={`mailto:${card.value}`}
                  className="text-primary-600 text-sm font-medium mt-3 inline-block hover:text-primary-700"
                >
                  {card.value}
                </a>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Contact Form */}
      <section className="py-12 md:py-16 px-4 bg-gray-50">
        <div className="max-w-2xl mx-auto">
          <ContactForm />
        </div>
      </section>
    </>
  );
}
