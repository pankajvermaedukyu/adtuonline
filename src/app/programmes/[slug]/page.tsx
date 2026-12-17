import React, { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProgrammeBySlug, programmes } from "@/data/programmes";
import { ProgrammeExplorer } from "@/components/ProgrammeExplorer";
import { ApplyTriggerButton } from "@/components/ApplyModalProvider";
import { assetPath } from "@/lib/assetPath";

export function generateStaticParams() {
  return programmes.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const prog = getProgrammeBySlug(slug);
  if (!prog) return { title: "Programme Not Found" };

  return {
    title: `${prog.shortTitle} (${prog.fullTitle})`,
    description: `${prog.overview} ${prog.duration}, ${prog.credits} credits.`,
  };
}

const pedagogyItems = [
  {
    title: "Live & Recorded Classes",
    detail:
      "Interactive weekend and evening live sessions paired with 24/7 recorded lectures on the LMS.",
  },
  {
    title: "Industry-Aligned Curriculum",
    detail:
      "Case studies, practical labs, and real-world business and technology capstone projects.",
  },
  {
    title: "Dedicated Mentorship",
    detail:
      "Academic advisors, live doubt-clearing support, and structured career readiness coaching.",
  },
  {
    title: "AI-Proctored Exams",
    detail:
      "Secure online continuous assessments and AI-enabled remote proctored end-term examinations.",
  },
];

export default function ProgrammeDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#F8FAFC]" />}>
      <ProgrammeDetailContent params={params} />
    </Suspense>
  );
}

async function ProgrammeDetailContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const programme = getProgrammeBySlug(slug);
  if (!programme) notFound();

  const otherProgrammes = programmes.filter((p) => p.slug !== programme.slug);
  const shortLabel = programme.shortTitle.replace(" Programme", "");

  return (
    <div className="bg-[#F8FAFC]">
      {/* 1. Full-Width Dark Photo Hero Banner (Exact Match to Figma node-id=53-46) */}
      <section
        className="relative bg-cover bg-center text-white"
        style={{
          backgroundImage: `url('${assetPath("/images/generated/hero-learners.jpg")}')`,
        }}
      >
        <div className="bg-[#172243]/85 py-14 lg:py-20">
          <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
            {/* Left Side */}
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold text-white/90">
                Join our community of online learners
              </p>

              <h1 className="mt-2 text-3xl font-extrabold leading-tight text-white sm:text-5xl">
                {programme.fullTitle}
              </h1>

              <div className="mt-5 flex flex-wrap items-center gap-6 text-xs font-medium text-white/90 sm:text-sm">
                <span>{programme.duration}</span>
                <span>{programme.mode}</span>
              </div>
            </div>

            {/* Right-Side Translucent Glassmorphic Card */}
            <div className="lg:col-span-5">
              <div className="rounded-xl border border-white/20 bg-white/10 p-6 backdrop-blur-xs sm:p-7">
                <div className="text-xs font-extrabold uppercase tracking-wider text-[#F7C631]">
                  ONLINE {programme.slug.toUpperCase()}
                </div>
                <p className="mt-3 text-lg font-extrabold leading-snug text-white sm:text-xl">
                  Build the confidence to lead, innovate and make an impact.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Main 2-Column Asymmetric Content Area */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          {/* Left Column (~65%): About + Curriculum + Specializations */}
          <div className="space-y-6 lg:col-span-8">
            {/* Card 1: About the Programme */}
            <div className="rounded-xl border border-[#E2E8F0] bg-white p-6 sm:p-8">
              <h2 className="text-xl font-extrabold text-[#172243] sm:text-2xl">
                About the {shortLabel}
              </h2>
              <div className="mt-4 space-y-3 text-sm leading-relaxed text-[#64748B]">
                <p>{programme.overview}</p>
                <p>
                  Structured across {programme.duration} ({programme.credits} credits),
                  the curriculum blends core academic foundations with practical
                  projects, case studies, and interactive faculty mentorship.
                </p>
                <p>
                  Graduates earn a UGC-DEB entitled degree from Assam down town
                  University (NAAC A+), equipping them with career-ready skills for
                  leadership roles and higher studies.
                </p>
              </div>
            </div>

            {/* Cards 2 & 3: Curriculum & Specializations */}
            <ProgrammeExplorer programme={programme} />
          </div>

          {/* Right Sidebar (~35%): Fee Structure + Eligibility + Brochure */}
          <aside className="space-y-6 lg:col-span-4">
            {/* Sidebar Card 1: Fee Structure & Eligibility */}
            <div
              id="fee-structure"
              className="rounded-xl border border-[#E2E8F0] bg-white p-6"
            >
              <h2 className="text-base font-extrabold text-[#172243]">
                Fee Structure &amp; Eligibility
              </h2>

              <div className="mt-4 divide-y divide-[#E2E8F0] text-sm">
                <div className="flex items-center justify-between py-2.5">
                  <span className="text-[#64748B]">Application Fee</span>
                  <span className="font-extrabold text-[#172243]">
                    {programme.feeSummary.applicationFee}
                  </span>
                </div>
                <div className="flex items-center justify-between py-2.5">
                  <span className="text-[#64748B]">Per Semester</span>
                  <span className="font-extrabold text-[#172243]">
                    {programme.feeSummary.perSemester}
                  </span>
                </div>
                <div className="flex items-center justify-between py-2.5">
                  <span className="text-[#64748B]">Total Programme Fee</span>
                  <span className="font-extrabold text-[#172243]">
                    {programme.feeSummary.totalFee}
                  </span>
                </div>
                <div className="flex items-center justify-between py-2.5">
                  <span className="text-[#64748B]">Study Mode</span>
                  <span className="font-extrabold text-[#172243]">100% Online</span>
                </div>
              </div>

              {programme.feeSummary.oneTimeOffer && (
                <div className="mt-3 rounded-lg border border-[#F7C631] bg-[#FFFBEB] p-3 text-xs font-bold text-[#172243]">
                  One-Time Offer: {programme.feeSummary.oneTimeOffer}
                </div>
              )}

              <ApplyTriggerButton
                programme={programme.slug}
                className="mt-5 block w-full rounded-lg bg-[#F7C631] px-4 py-3 text-center text-sm font-extrabold text-[#172243] transition hover:bg-[#eab822]"
              >
                Enrol Now
              </ApplyTriggerButton>
            </div>

            {/* Sidebar Card 2: Eligibility */}
            <div className="rounded-xl border border-[#E2E8F0] bg-white p-6">
              <h2 className="text-base font-extrabold text-[#172243]">
                Eligibility
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[#64748B]">
                {programme.eligibility}
              </p>
            </div>

            {/* Sidebar Card 3: Brochure */}
            <div className="rounded-xl border border-[#E2E8F0] bg-white p-6">
              <h2 className="text-base font-extrabold text-[#172243]">
                Get the {programme.slug.toUpperCase()} programme brochure
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#64748B]">
                Explore programme details, semester subjects, eligibility and fee
                information.
              </p>
              <Link
                href="/admissions/how-to-apply"
                className="mt-5 block w-full rounded-lg bg-[#F7C631] px-4 py-3 text-center text-sm font-extrabold text-[#172243] transition hover:bg-[#eab822]"
              >
                Download Brochure →
              </Link>
            </div>
          </aside>
        </div>
      </section>

      {/* 3. Pedagogy / Highlights Strip (4 Equal White Bordered Cards, No Icons) */}
      <section className="mx-auto max-w-7xl px-4 pb-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {pedagogyItems.map((item) => (
            <div
              key={item.title}
              className="rounded-xl border border-[#E2E8F0] bg-white p-6"
            >
              <h2 className="text-sm font-extrabold text-[#172243]">
                {item.title}
              </h2>
              <p className="mt-2 text-xs leading-relaxed text-[#64748B]">
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Career Outcomes Section (Full-Width Dark Navy Band #172243) */}
      <section className="bg-[#172243] py-14 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-xs font-extrabold uppercase tracking-wider text-[#F7C631]">
            CAREER OUTCOMES
          </div>
          <h2 className="mt-2 text-2xl font-extrabold text-white sm:text-3xl">
            Roles You Can Pursue After {programme.shortTitle}
          </h2>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {programme.careerRoles.map((role) => (
              <div
                key={role}
                className="rounded-lg border border-white/15 bg-[#253252] px-5 py-4 text-sm font-bold text-white"
              >
                {role}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Explore Other Online Programmes (3-Column Light Cards) */}
      <section className="bg-[#F8FAFC] py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-extrabold text-[#172243]">
            Explore Other Online Programmes
          </h2>
          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
            {otherProgrammes.map((other) => (
              <Link
                key={other.slug}
                href={`/programmes/${other.slug}`}
                className="rounded-xl border border-[#E2E8F0] bg-white p-6 transition hover:border-[#172243]"
              >
                <h3 className="text-base font-extrabold text-[#172243]">
                  {other.shortTitle}
                </h3>
                <p className="mt-2 text-xs font-medium text-[#64748B]">
                  {other.duration} • {other.credits} Credits
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
