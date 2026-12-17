import React from "react";
import Link from "next/link";
import { Download, Mail, MapPin, Phone } from "lucide-react";
import { siteConfig } from "@/data/siteConfig";
import { assetPath } from "@/lib/assetPath";

export function Footer() {
  return (
    <footer className="bg-[#192335] text-white">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Column 1: Brand + Gold Pill Brochure CTA */}
          <div>
            <div className="inline-flex items-center rounded-xl bg-white px-4 py-2.5 shadow-xs">
              <img
                src={assetPath("/images/brand/Online_adtu_Logo1.svg")}
                alt={siteConfig.universityFullName}
                className="h-10 w-auto"
              />
            </div>
            <p className="mt-4 text-sm leading-relaxed text-white/80">
              {siteConfig.departmentName} — {siteConfig.universityFullName}. UGC-DEB
              entitled online degree programmes.
            </p>
            <Link
              href="/admissions/how-to-apply"
              className="mt-5 inline-flex items-center gap-2 rounded-lg bg-white px-5 py-2.5 text-xs font-bold text-[#192335] transition hover:bg-[#fcca0a]"
            >
              <Download className="h-4 w-4" />
              <span>Download Brochure</span>
            </Link>
          </div>

          {/* Column 2: Campus Address */}
          <div>
            <h3 className="text-base font-bold text-[#fcca0a]">
              {siteConfig.campusAddress.title}
            </h3>
            <div className="mt-4 space-y-2.5 text-sm text-white/90">
              <div className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#fcca0a]" />
                <div>
                  {siteConfig.campusAddress.lines.map((line) => (
                    <p key={line}>{line}</p>
                  ))}
                </div>
              </div>
              <a
                href={`tel:${siteConfig.campusAddress.phone.replace(/\s+/g, "")}`}
                className="flex items-center gap-2.5 hover:text-[#ffd452]"
              >
                <Phone className="h-4 w-4 shrink-0 text-[#fcca0a]" />
                <span>{siteConfig.campusAddress.phone}</span>
              </a>
            </div>
          </div>

          {/* Column 3: Corporate Office */}
          <div>
            <h3 className="text-base font-bold text-[#fcca0a]">
              {siteConfig.corporateAddress.title}
            </h3>
            <div className="mt-4 space-y-2.5 text-sm text-white/90">
              <div className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#fcca0a]" />
                <div>
                  {siteConfig.corporateAddress.lines.map((line) => (
                    <p key={line}>{line}</p>
                  ))}
                </div>
              </div>
              <a
                href={`tel:${siteConfig.corporateAddress.phone.replace(/\s+/g, "")}`}
                className="flex items-center gap-2.5 hover:text-[#ffd452]"
              >
                <Phone className="h-4 w-4 shrink-0 text-[#fcca0a]" />
                <span>{siteConfig.corporateAddress.phone}</span>
              </a>
            </div>
          </div>

          {/* Column 4: Contact Us */}
          <div>
            <h3 className="text-base font-bold text-[#fcca0a]">Contact Us</h3>
            <div className="mt-4 space-y-2.5 text-sm text-white/90">
              <a
                href={`mailto:${siteConfig.email}`}
                className="flex items-center gap-2.5 hover:text-[#ffd452]"
              >
                <Mail className="h-4 w-4 shrink-0 text-[#fcca0a]" />
                <span>{siteConfig.email}</span>
              </a>
              <a
                href={siteConfig.tollFreeHref}
                className="flex items-center gap-2.5 hover:text-[#ffd452]"
              >
                <Phone className="h-4 w-4 shrink-0 text-[#fcca0a]" />
                <span>{siteConfig.tollFreePhone} (Toll-Free)</span>
              </a>
              <div className="pt-2">
                <Link
                  href="/contact-us"
                  className="text-xs font-semibold text-[#fcca0a] hover:underline"
                >
                  Open Enquiry &amp; Campus Map →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Legal Bar */}
      <div className="border-t border-white/10 bg-[#111113]">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 py-4 text-xs text-[#6b7385] sm:flex-row sm:px-6 lg:px-8">
          <p>
            Copyright © 2026 {siteConfig.universityFullName}. All
            Rights Reserved.
          </p>
          <div className="flex items-center gap-5 text-[#a6a6a6]">
            <Link href="/privacy-policy" className="hover:text-white">
              Privacy Policy
            </Link>
            <Link href="/terms-and-conditions" className="hover:text-white">
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
