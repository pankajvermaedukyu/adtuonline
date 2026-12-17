"use client";

import React, { useState } from "react";
import { PageHeader } from "@/components/PageHeader";
import { siteConfig } from "@/data/siteConfig";

export default function ApplyPage() {
  const [registered, setRegistered] = useState(false);

  return (
    <div>
      <PageHeader
        breadcrumb="Apply Online"
        title={`Admission Registration (${siteConfig.admissionCycle})`}
        subtitle="Create your applicant profile to start your online degree application."
      />
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="max-w-2xl rounded-3xl border border-[#e6e3f1] bg-white p-6 shadow-sm sm:p-8">
          {registered ? (
            <div className="rounded-2xl bg-[#eafaf1] p-6 text-left text-sm font-semibold text-[#1e7e34]">
              Application profile created! Connect this form to your backend/CRM endpoint
              to continue to document upload and fee payment.
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setRegistered(true);
              }}
              className="space-y-4"
            >
              <input
                required
                type="text"
                placeholder="Applicant Full Name"
                className="w-full rounded-xl border border-[#e6e3f1] px-4 py-3 text-sm text-[#192335] outline-none focus:border-[#2f57ef]"
              />
              <input
                required
                type="email"
                placeholder="Email Address"
                className="w-full rounded-xl border border-[#e6e3f1] px-4 py-3 text-sm text-[#192335] outline-none focus:border-[#2f57ef]"
              />
              <input
                required
                type="tel"
                placeholder="Mobile Number"
                className="w-full rounded-xl border border-[#e6e3f1] px-4 py-3 text-sm text-[#192335] outline-none focus:border-[#2f57ef]"
              />
              <select
                required
                defaultValue=""
                className="w-full rounded-xl border border-[#e6e3f1] px-4 py-3 text-sm text-[#192335] outline-none focus:border-[#2f57ef]"
              >
                <option value="" disabled>
                  Choose Degree Programme
                </option>
                <option value="mba">Online MBA (2 Years)</option>
                <option value="mca">Online MCA (2 Years)</option>
                <option value="bba">Online BBA (3 Years)</option>
                <option value="bca">Online BCA (3 Years)</option>
              </select>
              <button
                type="submit"
                className="w-full rounded-xl bg-[#dc3545] px-6 py-3.5 text-sm font-bold text-white transition hover:bg-[#bb2d3b]"
              >
                Register &amp; Proceed
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
