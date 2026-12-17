import React from "react";
import type { Metadata } from "next";
import { assetPath } from "@/lib/assetPath";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How Assam down town University (AdtU Online) collects, uses, shares, and protects personal information.",
};

interface PolicySection {
  num: string;
  title: string;
  paragraphs: string[];
  bullets?: string[];
}

const policySections: PolicySection[] = [
  {
    num: "01",
    title: "Information Collection and Use",
    paragraphs: [
      "Assam down town University (AdtU) collects personal information only when you voluntarily provide it through enquiry forms, event registrations, or direct communication.",
      "Personal details such as your name, email address, phone number, and postal address are used strictly for the stated purpose. You may update your information via email or your applicant profile. This policy does not extend to external websites or third-party organizations.",
    ],
  },
  {
    num: "02",
    title: "Information Sharing",
    paragraphs: [
      "We never sell, rent, or trade your personal information with third parties. Information may only be shared when: (1) you provide explicit permission, (2) trusted service providers or academic partners perform authorized tasks on our behalf, or (3) disclosure is required or permitted by law.",
      "All authorized recipients are bound to protect your data and use it solely for the stated institutional purpose.",
    ],
  },
  {
    num: "03",
    title: "Definition of Personal Information",
    paragraphs: [
      "Personal information refers to details that uniquely identify you—such as your full name, postal address, phone number, and email ID—requested to deliver study materials, respond to admission queries, or provide academic services.",
    ],
  },
  {
    num: "04",
    title: "Email Communication",
    paragraphs: [
      "Standard email is not encrypted end-to-end and may be viewed in transit; for confidential matters, please contact the University by telephone or in person.",
      "Email addresses are used solely by Assam down town University and never shared with unauthorized third parties. Official university communications originate exclusively from registered domains (such as @adtu.in and @adtuonline.in).",
    ],
  },
  {
    num: "05",
    title: "Security Measures",
    paragraphs: [
      "We maintain strict administrative, physical, and technical safeguards—including firewalls, secure servers, and restricted data access protocols—to protect your personal records against unauthorized access or misuse.",
    ],
  },
  {
    num: "06",
    title: "Copyright Notice",
    paragraphs: [
      "All website content, including text, graphics, images, videos, and study materials, is the intellectual property of Assam down town University and protected by applicable copyright laws. Commercial reproduction, modification, or redistribution without prior written permission from AdtU is prohibited.",
    ],
  },
  {
    num: "07",
    title: "Trademark Notice",
    paragraphs: [
      "All university names, emblems, and trademarks displayed on this portal are the property of Assam down town University. Unauthorized use of any trademark is strictly prohibited.",
    ],
  },
  {
    num: "08",
    title: "Cookies and Non-Personal Data",
    paragraphs: [
      "Our web servers automatically record standard non-personal technical data when you browse the portal, including:",
    ],
    bullets: [
      "IP address or domain name",
      "Browser type and version",
      "Operating system",
      "Date, time, and pages visited",
      "Referring website address",
    ],
  },
  {
    num: "09",
    title: "Consent and Communication",
    paragraphs: [
      "By using this website or registering for admissions and academic services, you authorize Assam down town University and its authorized representatives to contact you via email, SMS, WhatsApp, or telephone for programme updates, notifications, and academic support.",
    ],
  },
  {
    num: "10",
    title: "External Links",
    paragraphs: [
      "This portal may include links to external websites for your convenience. Assam down town University is not responsible for the privacy practices or content of external sites and encourages you to review their privacy policies before sharing personal data.",
    ],
  },
  {
    num: "11",
    title: "Policy Updates",
    paragraphs: [
      "Assam down town University may revise this Privacy Policy from time to time. Continued use of the website following any updates constitutes acceptance of the revised terms.",
    ],
  },
  {
    num: "12",
    title: "Disclaimer",
    paragraphs: [
      "Website content is provided on an 'as is' basis without warranty, and course details, fees, or schedules may change without prior notice. The University is not liable for loss or damage arising from misuse of personal data or unauthorized alteration of website content; unauthorized modification is a punishable offence.",
    ],
  },
];

export default function PrivacyPolicyPage() {
  return (
    <div>
      {/* 1. Left-Aligned Campus Photo Hero Banner (Figma node-id=26-15) */}
      <section
        className="relative bg-cover bg-center text-white"
        style={{
          backgroundImage: `url('${assetPath("/images/generated/campus-overview.jpg")}')`,
        }}
      >
        <div className="bg-[#0A1226]/55 py-20 lg:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h1 className="text-4xl font-extrabold leading-tight text-white sm:text-5xl">
              Privacy Policy
            </h1>
          </div>
        </div>
      </section>

      {/* 2. Cool-Gray Content Surface */}
      <section className="bg-[#F4F6FA] py-12 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Top Introduction Card with Gold Left Accent Bar */}
          <div className="rounded-xl border border-[#E2E8F0] border-l-4 border-l-[#F5B700] bg-white p-6 shadow-xs sm:p-8">
            <h2 className="text-2xl font-bold text-[#1C2540] sm:text-3xl">
              Your privacy matters to us.
            </h2>
            <p className="mt-3 max-w-4xl text-sm leading-relaxed text-[#5F6B85]">
              Assam down town University (AdtU) values the trust you place in us
              when you visit our website. We are committed to protecting the
              personal information you choose to share, and helping every
              learner, visitor and prospective student feel safe and confident
              when using our digital channels.
            </p>
          </div>

          {/* 2-Column Body Layout: Left Sticky TOC + Right 12 Policy Cards */}
          <div className="mt-8 grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
            {/* Left Sidebar: Quick Navigation */}
            <aside className="rounded-xl border border-[#E2E8F0] bg-white p-6 shadow-xs lg:sticky lg:top-24 lg:col-span-4">
              <div className="text-[11px] font-bold uppercase tracking-wider text-[#5F6B85]">
                ON THIS PAGE
              </div>
              <h2 className="mt-1 text-lg font-extrabold text-[#1C2540]">
                Policy sections
              </h2>

              <nav className="mt-4 space-y-1.5">
                {policySections.map((sec) => (
                  <a
                    key={sec.num}
                    href={`#section-${sec.num}`}
                    className="flex items-start gap-2.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold text-[#5F6B85] transition hover:bg-[#EEF2FF] hover:text-[#242B9B]"
                  >
                    <span className="shrink-0 font-extrabold text-[#242B9B]">
                      {sec.num}
                    </span>
                    <span>{sec.title}</span>
                  </a>
                ))}
              </nav>
            </aside>

            {/* Right Column: 12 Stacked Policy Cards + Bottom Green Callout */}
            <div className="space-y-5 lg:col-span-8">
              {policySections.map((sec) => (
                <article
                  key={sec.num}
                  id={`section-${sec.num}`}
                  className="scroll-mt-24 rounded-xl border border-[#E2E8F0] bg-white p-6 shadow-xs sm:p-7"
                >
                  <div className="flex items-center gap-3">
                    <span className="rounded-md bg-[#EEF2FF] px-2.5 py-1 text-xs font-extrabold text-[#242B9B]">
                      {sec.num}
                    </span>
                    <h2 className="text-lg font-extrabold text-[#1C2540]">
                      {sec.title}
                    </h2>
                  </div>

                  <div className="mt-4 space-y-3 text-sm leading-relaxed text-[#5F6B85]">
                    {sec.paragraphs.map((p) => (
                      <p key={p}>{p}</p>
                    ))}
                  </div>

                  {sec.bullets && (
                    <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm text-[#5F6B85]">
                      {sec.bullets.map((b) => (
                        <li key={b}>{b}</li>
                      ))}
                    </ul>
                  )}

                  {sec.num === "08" && (
                    <p className="mt-3 text-sm leading-relaxed text-[#5F6B85]">
                      Cookies are used solely to enhance your browsing
                      experience and improve site performance without collecting
                      personally identifiable information. You may disable
                      cookies at any time in your browser settings.
                    </p>
                  )}
                </article>
              ))}

              {/* Bottom Light Green Callout Box */}
              <div className="rounded-xl border border-[#BBF7D0] bg-[#F0FDF4] p-6">
                <h2 className="text-base font-extrabold text-[#166534]">
                  A note about this policy
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#15803D]">
                  This page is provided for general information. Course details,
                  fees and other website information may change without prior
                  notice. Please contact the University directly if you need
                  clarification about any information or privacy-related
                  concern.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
