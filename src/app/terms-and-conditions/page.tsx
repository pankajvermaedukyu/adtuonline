import React from "react";
import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: "Terms of use, enrollment rules, and refund guidelines.",
};

export default function TermsPage() {
  return (
    <div>
      <PageHeader
        breadcrumb="Terms & Conditions"
        title="Terms & Conditions"
        subtitle="Terms governing access to the online education portal and degree programmes."
      />
      <div className="mx-auto max-w-7xl space-y-6 px-4 py-14 text-sm leading-relaxed text-[#6b7385] sm:px-6 lg:px-8">
        <section className="space-y-5 rounded-2xl border border-[#e6e3f1] bg-white p-6 shadow-xs sm:p-8">
          <div>
            <h2 className="text-lg font-extrabold text-[#192335]">
              1. Admission &amp; Academic Integrity
            </h2>
            <p className="mt-2">
              Enrollment is subject to verification of original academic credentials and
              adherence to AI-proctored examination conduct guidelines.
            </p>
          </div>
          <div>
            <h2 className="text-lg font-extrabold text-[#192335]">
              2. Fee &amp; Refund Policy
            </h2>
            <p className="mt-2">
              Application fees are non-refundable. Tuition refunds prior to programme
              commencement follow applicable UGC-DEB norms; no refunds apply once
              enrollment is confirmed and LMS resources are accessed.
            </p>
          </div>
          <div>
            <h2 className="text-lg font-extrabold text-[#192335]">
              3. Governing Jurisdiction
            </h2>
            <p className="mt-2">
              All disputes are subject to the jurisdiction of courts in Guwahati, Assam.
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}
