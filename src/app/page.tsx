import React from "react";
import Link from "next/link";
import {
  Award,
  BookOpen,
  Check,
  ShieldCheck,
  Users,
} from "lucide-react";
import { homeContent } from "@/data/homeContent";
import { programmes } from "@/data/programmes";
import { siteConfig } from "@/data/siteConfig";
import { ApplyTriggerButton } from "@/components/ApplyModalProvider";
import { assetPath } from "@/lib/assetPath";

const campusInsightPhotos = [
  { alt: "Campus Activity", image: "/images/campus/campus1.png" },
  { alt: "Campus Dance", image: "/images/campus/campus2.png" },
  { alt: "Campus Event", image: "/images/campus/campus3.png" },
  { alt: "Campus Chefs", image: "/images/campus/campus4.png" },
  { alt: "Industry Session", image: "/images/campus/campus5.png" },
  { alt: "Campus Reception", image: "/images/campus/campus6.png" },
];

const accreditationLogos = [
  { label: "UGC", image: "/images/accreditations/ugc.png" },
  { label: "AICTE", image: "/images/accreditations/aicte.png" },
  { label: "NAAC", image: "/images/accreditations/naac.png" },
  { label: "NIRF", image: "/images/accreditations/nirf.png" },
  { label: "AIU", image: "/images/accreditations/aiu.png" },
  { label: "ISO 9001:2015", image: "/images/accreditations/glocert-iso.jpeg" },
  { label: "QS I-GAUGE", image: "/images/accreditations/qs-igauge.png" },
  { label: "IAU", image: "/images/accreditations/iau.png" },
  { label: "THE Impact Ranking", image: "/images/accreditations/impact-ranking.jpg" },
  { label: "IIRF", image: "/images/accreditations/iirf.jpeg" },
  { label: "UI GreenMetric", image: "/images/accreditations/green-metric.png" },
  { label: "Govt. of Assam", image: "/images/accreditations/goa.png" },
];

export default function HomePage() {
  return (
    <div className="bg-white">
      {/* 1. Hero Section (Matches Figma Prototype) */}
      <section className="bg-[#eef2ff] py-12 lg:py-16">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-6">
            <div className="text-[11px] font-extrabold uppercase tracking-widest text-[#3b5bdb]">
              UGC-ENTITLED
            </div>

            <h1 className="mt-2.5 text-4xl font-extrabold leading-[1.12] tracking-tight text-[#192335] sm:text-5xl">
              Study Anywhere,
              <br />
              Study Anytime
            </h1>

            <p className="mt-4 max-w-md text-sm leading-relaxed text-[#6b7385]">
              with AdtU Online degrees designed around your life &amp; career.
            </p>
            <p className="mt-2 max-w-md text-xs leading-relaxed text-[#6b7385]">
              Explore flexible, industry-aligned BBA, BCA, MBA, and MCA programmes from
              a NAAC A+ accredited university.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href="#programmes"
                className="rounded-lg bg-[#3b5bdb] px-5 py-2.5 text-xs font-bold text-white shadow-xs transition hover:bg-[#2f49c6]"
              >
                Explore Programmes
              </a>
              <ApplyTriggerButton className="rounded-lg border border-[#d0d7e5] bg-white px-5 py-2.5 text-xs font-bold text-[#192335] transition hover:border-[#3b5bdb] hover:text-[#3b5bdb]">
                Apply Now
              </ApplyTriggerButton>
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-4 text-[11px] font-semibold text-[#3b5bdb]">
              <span>Flexible Classes</span>
              <span className="text-[#c5cde0]">•</span>
              <span>Live &amp; Recorded</span>
              <span className="text-[#c5cde0]">•</span>
              <span>Career Focus</span>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-xl border border-[#dce3f5] bg-white p-2 shadow-sm">
              <img
                src={assetPath("/images/hero-collage.jpg")}
                alt="Study Anywhere, Study Anytime with AdtU Online"
                className="aspect-[16/10] w-full rounded-lg object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. Overview Section */}
      <section className="py-14 lg:py-16">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-xl border border-[#e6e3f1] shadow-xs">
              <img
                src={assetPath("/images/generated/campus-overview.jpg")}
                alt="Assam down town University Campus"
                className="aspect-[16/10] w-full object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-7">
            <h2 className="text-2xl font-extrabold text-[#192335]">Overview</h2>
            <div className="mt-4 space-y-3 text-xs leading-relaxed text-[#6b7385] sm:text-sm">
              {homeContent.overview.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. Explore Our Programmes (2x2 Horizontal Split Cards) */}
      <section id="programmes" className="bg-[#f8f9fc] py-14 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-extrabold text-[#192335]">
            Explore Our Programmes
          </h2>

          <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
            {programmes.map((prog) => (
              <div
                key={prog.slug}
                className="overflow-hidden rounded-xl border border-[#e6e3f1] bg-white p-4 shadow-xs transition hover:border-[#3b5bdb] sm:flex sm:gap-5"
              >
                <div className="h-44 shrink-0 overflow-hidden rounded-lg bg-[#eef2ff] sm:h-auto sm:w-44">
                  <img
                    src={assetPath(prog.image)}
                    alt={prog.shortTitle}
                    className="h-full w-full object-cover"
                  />
                </div>

                <div className="mt-4 flex flex-1 flex-col justify-between sm:mt-0">
                  <div>
                    <h3 className="text-base font-extrabold text-[#192335]">
                      {prog.shortTitle}
                    </h3>
                    <div className="mt-1 text-xs font-bold text-[#3b5bdb]">
                      {prog.duration}
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-[#6b7385]">
                      <strong className="text-[#192335]">Eligibility:</strong>{" "}
                      {prog.eligibility}
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#6b7385]">
                      <strong className="text-[#192335]">Specializations:</strong>{" "}
                      {prog.specializations.map((s) => s.name).join(", ")}
                    </p>
                  </div>

                  <div className="mt-4 flex flex-wrap items-center gap-2.5 pt-2">
                    <Link
                      href={`/programmes/${prog.slug}#fee-structure`}
                      className="rounded-lg border border-[#d0d7e5] bg-white px-4 py-2 text-xs font-bold text-[#192335] transition hover:border-[#3b5bdb] hover:text-[#3b5bdb]"
                    >
                      Fee Structure
                    </Link>
                    <Link
                      href={`/programmes/${prog.slug}`}
                      className="rounded-lg bg-[#3b5bdb] px-4 py-2 text-xs font-bold text-white transition hover:bg-[#2f49c6]"
                    >
                      Curriculum Details
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Recognitions & Accreditations */}
      <section className="py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-lg font-extrabold text-[#192335]">
            Recognitions &amp; Accreditations
          </h2>

          <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
            {accreditationLogos.map((item) => (
              <div
                key={item.label}
                className="flex h-24 items-center justify-center rounded-xl border border-[#e6e3f1] bg-white p-3 shadow-xs transition hover:border-[#3b5bdb]"
              >
                <img
                  src={assetPath(item.image)}
                  alt={item.label}
                  className="max-h-14 w-auto object-contain"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Dark Slate Feature Band (AdtU Online Programmes) */}
      <section className="bg-[#5b6069] py-12 text-white">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-6">
            {homeContent.whyChooseUs.cards.slice(0, 2).map((card) => (
              <div
                key={card.title}
                className="rounded-lg bg-white p-5 text-[#192335] shadow-xs"
              >
                <h3 className="text-sm font-extrabold">{card.title}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#6b7385]">
                  {card.description}
                </p>
              </div>
            ))}
          </div>

          <div className="lg:col-span-6">
            <h2 className="text-xl font-extrabold text-white">
              {homeContent.whyChooseUs.heading}
            </h2>
            <ul className="mt-4 space-y-2.5">
              {homeContent.whyChooseUs.bullets.slice(0, 4).map((bullet) => (
                <li
                  key={bullet}
                  className="flex items-center gap-2.5 text-xs font-medium text-white/90"
                >
                  <Check className="h-4 w-4 shrink-0 text-[#fcca0a]" />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 6. Features That Empower Your Learning */}
      <section className="py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-extrabold text-[#192335]">
            Features That Empower Your Learning
          </h2>

          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {homeContent.features.map((feat, idx) => (
              <div
                key={feat.title}
                className="rounded-xl border border-[#e6e3f1] bg-white p-5 shadow-xs"
              >
                <div className="flex h-8 w-8 items-center justify-center rounded-md border border-[#e6e3f1] bg-[#f8f9fc] text-[#3b5bdb]">
                  {idx === 0 && <BookOpen className="h-4 w-4" />}
                  {idx === 1 && <Users className="h-4 w-4" />}
                  {idx === 2 && <Award className="h-4 w-4" />}
                  {idx === 3 && <ShieldCheck className="h-4 w-4" />}
                </div>
                <h3 className="mt-4 text-sm font-extrabold text-[#192335]">
                  {feat.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#6b7385]">
                  {feat.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Career Advantages You Will Get */}
      <section className="border-t border-[#f2f5f9] py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-extrabold text-[#192335]">
            Career Advantages You Will Get
          </h2>

          <div className="mt-8 grid grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
            {homeContent.careerAdvantages.map((adv) => (
              <div
                key={adv}
                className="rounded-xl border border-[#f2f5f9] bg-[#f8f9fc] p-5"
              >
                <h3 className="text-sm font-extrabold text-[#192335]">{adv}</h3>
                <p className="mt-1.5 text-xs text-[#6b7385]">
                  Dedicated career readiness, mentoring, and industry connections for
                  online degree learners.
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Campus Insight (Varied-Size Asymmetric Image Gallery) */}
      <section className="py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-extrabold text-[#192335]">Campus Insight</h2>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-12">
            {/* Row 1: Wide (6) + Medium (3) + Medium (3) */}
            <div className="group relative overflow-hidden rounded-xl border border-[#e6e3f1] bg-white shadow-xs lg:col-span-6">
              <img
                src={assetPath(campusInsightPhotos[0].image)}
                alt={campusInsightPhotos[0].alt}
                className="h-64 w-full object-cover transition duration-300 group-hover:scale-105 lg:h-72"
              />
              <div className="absolute inset-x-0 bottom-0 bg-[#192335]/80 px-4 py-2.5 opacity-0 transition group-hover:opacity-100">
                <span className="text-xs font-bold text-white">
                  {campusInsightPhotos[0].alt}
                </span>
              </div>
            </div>

            <div className="group relative overflow-hidden rounded-xl border border-[#e6e3f1] bg-white shadow-xs lg:col-span-3">
              <img
                src={assetPath(campusInsightPhotos[1].image)}
                alt={campusInsightPhotos[1].alt}
                className="h-64 w-full object-cover transition duration-300 group-hover:scale-105 lg:h-72"
              />
              <div className="absolute inset-x-0 bottom-0 bg-[#192335]/80 px-4 py-2.5 opacity-0 transition group-hover:opacity-100">
                <span className="text-xs font-bold text-white">
                  {campusInsightPhotos[1].alt}
                </span>
              </div>
            </div>

            <div className="group relative overflow-hidden rounded-xl border border-[#e6e3f1] bg-white shadow-xs lg:col-span-3">
              <img
                src={assetPath(campusInsightPhotos[2].image)}
                alt={campusInsightPhotos[2].alt}
                className="h-64 w-full object-cover transition duration-300 group-hover:scale-105 lg:h-72"
              />
              <div className="absolute inset-x-0 bottom-0 bg-[#192335]/80 px-4 py-2.5 opacity-0 transition group-hover:opacity-100">
                <span className="text-xs font-bold text-white">
                  {campusInsightPhotos[2].alt}
                </span>
              </div>
            </div>

            {/* Row 2: Compact (3) + Medium (4) + Wide (5) */}
            <div className="group relative overflow-hidden rounded-xl border border-[#e6e3f1] bg-white shadow-xs lg:col-span-3">
              <img
                src={assetPath(campusInsightPhotos[3].image)}
                alt={campusInsightPhotos[3].alt}
                className="h-56 w-full object-cover transition duration-300 group-hover:scale-105"
              />
              <div className="absolute inset-x-0 bottom-0 bg-[#192335]/80 px-4 py-2.5 opacity-0 transition group-hover:opacity-100">
                <span className="text-xs font-bold text-white">
                  {campusInsightPhotos[3].alt}
                </span>
              </div>
            </div>

            <div className="group relative overflow-hidden rounded-xl border border-[#e6e3f1] bg-white shadow-xs lg:col-span-4">
              <img
                src={assetPath(campusInsightPhotos[4].image)}
                alt={campusInsightPhotos[4].alt}
                className="h-56 w-full object-cover transition duration-300 group-hover:scale-105"
              />
              <div className="absolute inset-x-0 bottom-0 bg-[#192335]/80 px-4 py-2.5 opacity-0 transition group-hover:opacity-100">
                <span className="text-xs font-bold text-white">
                  {campusInsightPhotos[4].alt}
                </span>
              </div>
            </div>

            <div className="group relative overflow-hidden rounded-xl border border-[#e6e3f1] bg-white shadow-xs sm:col-span-2 lg:col-span-5">
              <img
                src={assetPath(campusInsightPhotos[5].image)}
                alt={campusInsightPhotos[5].alt}
                className="h-56 w-full object-cover transition duration-300 group-hover:scale-105"
              />
              <div className="absolute inset-x-0 bottom-0 bg-[#192335]/80 px-4 py-2.5 opacity-0 transition group-hover:opacity-100">
                <span className="text-xs font-bold text-white">
                  {campusInsightPhotos[5].alt}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 9. Admission Process (Exact Match to Screenshot) */}
      <section className="bg-[#f8f9fc] py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-extrabold text-[#192335]">
            Admission Process
          </h2>

          <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {homeContent.admissionSteps.map((s) => (
              <div
                key={s.step}
                className="rounded-md border border-[#eef0f6] bg-white p-6"
              >
                <div className="text-2xl font-bold leading-none text-[#dfe4ee]">
                  {s.step}
                </div>
                <h3 className="mt-4 text-sm font-extrabold text-[#192335]">
                  {s.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#6b7385]">
                  {s.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 10. Counsellor CTA Banner (Exact Match to Screenshot: Dark Left + Layered Two-Photo Right) */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch bg-white lg:grid-cols-12">
          <div className="flex flex-col justify-center bg-[#161d2e] p-8 text-white sm:p-12 lg:col-span-6">
            <h2 className="text-2xl font-extrabold leading-snug sm:text-3xl">
              Not sure which course is right for you?
            </h2>
            <p className="mt-3 text-xs leading-relaxed text-white/75 sm:text-sm">
              Our advisors are here to help you find a programme that fits your
              goals and schedule.
            </p>
            <div className="mt-6">
              <a
                href={siteConfig.tollFreeHref}
                className="inline-block rounded-md bg-[#3b5bdb] px-5 py-2.5 text-xs font-bold text-white transition hover:bg-[#2f49c6]"
              >
                Book Free Call
              </a>
            </div>
          </div>

          <div className="relative flex items-center bg-white lg:col-span-6">
            <div className="relative h-64 w-full lg:h-full">
              <img
                src={assetPath("/images/generated/hero-learners.jpg")}
                alt="Admissions advisor"
                className="h-full w-3/4 object-cover"
              />
              <div className="absolute right-0 top-1/2 w-1/2 -translate-y-1/2 border-4 border-white bg-white shadow-lg">
                <img
                  src={assetPath("/images/generated/study-workspace.jpg")}
                  alt="Online learning session"
                  className="aspect-[16/10] w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
