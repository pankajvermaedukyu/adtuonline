"use client";

import React, { useState } from "react";
import { Mail, MapPin, Navigation, Phone } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { siteConfig } from "@/data/siteConfig";

const travelDistances = [
  { label: "Lokpriya Gopinath Bordoloi International Airport", distance: "36.3 KMS" },
  { label: "Guwahati Railway Station", distance: "14.0 KMS" },
  { label: "Kamakhya Railway Station", distance: "21.4 KMS" },
  { label: "ISBT Betkuchi Bus Station", distance: "23.0 KMS" },
];

export default function ContactUsPage() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <div>
      <PageHeader
        breadcrumb="Contact Us"
        title="Contact Us"
        subtitle="Reach our admissions desk for counselling, fee details, or international enquiries."
      />

      <div className="mx-auto max-w-7xl space-y-12 px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Left: Info Cards */}
          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-2xl border border-[#e6e3f1] bg-white p-6 shadow-xs">
              <h2 className="text-lg font-extrabold text-[#192335]">
                {siteConfig.campusAddress.title}
              </h2>
              <p className="mt-2 flex items-start gap-2 text-sm text-[#6b7385]">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#282673]" />
                <span>{siteConfig.campusAddress.lines.join(", ")}</span>
              </p>
              <p className="mt-2 flex items-center gap-2 text-sm font-semibold text-[#192335]">
                <Phone className="h-4 w-4 text-[#282673]" />
                <span>{siteConfig.tollFreePhone} (National Toll-Free)</span>
              </p>
            </div>

            <div className="rounded-2xl border border-[#e6e3f1] bg-white p-6 shadow-xs">
              <h2 className="text-lg font-extrabold text-[#192335]">
                {siteConfig.corporateAddress.title}
              </h2>
              <p className="mt-2 flex items-start gap-2 text-sm text-[#6b7385]">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#282673]" />
                <span>{siteConfig.corporateAddress.lines.join(", ")}</span>
              </p>
              <p className="mt-2 flex items-center gap-2 text-sm font-semibold text-[#192335]">
                <Phone className="h-4 w-4 text-[#282673]" />
                <span>{siteConfig.corporateAddress.phone}</span>
              </p>
            </div>

            <div className="rounded-2xl border border-[#e6e3f1] bg-white p-6 shadow-xs">
              <h2 className="text-lg font-extrabold text-[#192335]">
                International &amp; Email Support
              </h2>
              <p className="mt-2 flex items-center gap-2 text-sm text-[#192335]">
                <Phone className="h-4 w-4 text-[#282673]" />
                <span>{siteConfig.internationalPhone} (International)</span>
              </p>
              <p className="mt-2 flex items-center gap-2 text-sm text-[#282673]">
                <Mail className="h-4 w-4" />
                <span>{siteConfig.email}</span>
              </p>
            </div>
          </div>

          {/* Right: Enquiry Form */}
          <div className="rounded-2xl border border-[#e6e3f1] bg-white p-6 shadow-sm sm:p-8 lg:col-span-7">
            <h2 className="text-2xl font-extrabold text-[#192335]">
              Send an Enquiry
            </h2>
            <p className="mt-1 text-sm text-[#6b7385]">
              Fill out this form and an admissions counsellor will contact you.
            </p>

            {submitted ? (
              <div className="mt-6 rounded-2xl bg-[#eafaf1] p-6 text-sm font-semibold text-[#1e7e34]">
                Thank you! Your enquiry has been recorded. Our admissions team will reach
                out shortly.
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setSubmitted(true);
                }}
                className="mt-6 space-y-4"
              >
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <input
                    required
                    type="text"
                    placeholder="Full Name"
                    className="w-full rounded-xl border border-[#e6e3f1] px-4 py-3 text-sm text-[#192335] outline-none focus:border-[#282673]"
                  />
                  <input
                    required
                    type="email"
                    placeholder="Email Address"
                    className="w-full rounded-xl border border-[#e6e3f1] px-4 py-3 text-sm text-[#192335] outline-none focus:border-[#282673]"
                  />
                </div>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <input
                    required
                    type="tel"
                    placeholder="Phone / WhatsApp Number"
                    className="w-full rounded-xl border border-[#e6e3f1] px-4 py-3 text-sm text-[#192335] outline-none focus:border-[#282673]"
                  />
                  <select
                    required
                    defaultValue=""
                    className="w-full rounded-xl border border-[#e6e3f1] px-4 py-3 text-sm text-[#192335] outline-none focus:border-[#282673]"
                  >
                    <option value="" disabled>
                      Select Programme
                    </option>
                    <option value="mba">Online MBA</option>
                    <option value="mca">Online MCA</option>
                    <option value="bba">Online BBA</option>
                    <option value="bca">Online BCA</option>
                  </select>
                </div>
                <textarea
                  rows={4}
                  placeholder="Your message or question..."
                  className="w-full rounded-xl border border-[#e6e3f1] px-4 py-3 text-sm text-[#192335] outline-none focus:border-[#282673]"
                />
                <button
                  type="submit"
                  className="rounded-xl bg-[#282673] px-6 py-3.5 text-sm font-bold text-white transition hover:bg-[#192335]"
                >
                  Submit Enquiry
                </button>
              </form>
            )}
          </div>
        </div>

        {/* How to Reach AdtU */}
        <section className="rounded-2xl border border-[#e6e3f1] bg-[#f5f7fa] p-6 sm:p-8">
          <div className="flex items-center gap-2 text-lg font-extrabold text-[#192335]">
            <Navigation className="h-5 w-5 text-[#282673]" />
            <h2>How to Reach AdtU Campus (Panikhaiti, Guwahati)</h2>
          </div>
          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {travelDistances.map((t) => (
              <div
                key={t.label}
                className="rounded-xl border border-[#e6e3f1] bg-white p-4"
              >
                <div className="text-xl font-extrabold text-[#282673]">
                  {t.distance}
                </div>
                <div className="mt-1 text-xs font-medium text-[#6b7385]">{t.label}</div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
