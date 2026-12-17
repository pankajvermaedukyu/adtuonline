import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { assetPath } from "@/lib/assetPath";

export const metadata: Metadata = {
  title: "Student LMS Login",
  description: "Sign in to access live classes, recorded lectures, and assignments.",
};

export default function StudentLoginPage() {
  return (
    <div>
      <PageHeader
        breadcrumb="Student Login"
        title="Student Learning Portal (LMS)"
        subtitle="Sign in with your university enrollment credentials to access coursework."
      />
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <form className="max-w-md space-y-4 rounded-2xl border border-[#e6e3f1] bg-white p-6 shadow-sm sm:p-8">
          <div className="flex justify-center pb-2">
            <img
              src={assetPath("/images/brand/AdtU-Online-logo.svg")}
              alt="AdtU Online"
              className="h-11 w-auto"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-bold text-[#192335]">
              Username / Enrollment Email
            </label>
            <input
              type="text"
              required
              placeholder="student@adtuonline.in"
              className="w-full rounded-xl border border-[#e6e3f1] px-4 py-3 text-sm text-[#192335] outline-none focus:border-[#282673]"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-bold text-[#192335]">
              Password
            </label>
            <input
              type="password"
              required
              placeholder="••••••••"
              className="w-full rounded-xl border border-[#e6e3f1] px-4 py-3 text-sm text-[#192335] outline-none focus:border-[#282673]"
            />
          </div>
          <button
            type="submit"
            className="w-full rounded-xl bg-[#282673] px-6 py-3.5 text-sm font-bold text-white transition hover:bg-[#192335]"
          >
            Log In to LMS
          </button>

          <div className="flex items-center justify-between pt-2 text-xs text-[#6b7385]">
            <Link href="/contact-us" className="font-semibold text-[#282673] hover:underline">
              Lost password?
            </Link>
            <span>Cookies must be enabled</span>
          </div>
        </form>
      </div>
    </div>
  );
}
