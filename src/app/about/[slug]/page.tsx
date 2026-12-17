import React, { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Check } from "lucide-react";
import {
  cdoeLeadership,
  leadershipProfiles,
} from "@/data/pagesContent";
import { TeamAccordions } from "@/components/TeamAccordions";
import { assetPath } from "@/lib/assetPath";

const metaMap: Record<string, { title: string; breadcrumb: string; subtitle: string }> = {
  cdoe: {
    title: "Centre for Distance and Online Education (CDOE)",
    breadcrumb: "About Us > AdtU CDOE",
    subtitle:
      "NAAC A+ accredited online higher education from Assam down town University, delivering UGC-DEB entitled degrees.",
  },
  "vision-mission": {
    title: "Vision & Mission",
    breadcrumb: "About Us > Vision & Mission",
    subtitle:
      "To become a Globally Recognized University from North Eastern Region of India, dedicated to holistic student development.",
  },
  "core-values": {
    title: "AdtU Core Values",
    breadcrumb: "About Us > Core Values",
    subtitle: "The foundational principles guiding teaching, research, and governance.",
  },
  leadership: {
    title: "University Leadership",
    breadcrumb: "About Us > Leadership",
    subtitle: "Academic and executive leadership guiding Assam down town University.",
  },
  "our-team": {
    title: "CDOE Team & Faculty",
    breadcrumb: "About Us > Our Team",
    subtitle:
      "CDOE directorate, dedicated faculty across four departments, and student support staff.",
  },
  "strategy-plan": {
    title: "Strategy Plan for Online Delivery",
    breadcrumb: "About Us > Strategy Plan",
    subtitle: "7-stage lifecycle ensuring high-quality online learning delivery.",
  },
};

export function generateStaticParams() {
  return Object.keys(metaMap).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const page = metaMap[slug];
  if (!page) return { title: "About Us" };
  return { title: page.title, description: page.subtitle };
}

function getInitials(name: string) {
  return name
    .replace(/^(Prof\.|Dr\.|Mr\.|Ms\.|\(Dr\.\))\s*/gi, "")
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((n) => n[0]?.toUpperCase() ?? "")
    .join("");
}

export default function AboutSubPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  


  return (
    <Suspense fallback={<div className="min-h-screen bg-white" />}>
      <AboutSubPageContent params={params} />
    </Suspense>
  );
}

async function AboutSubPageContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const meta = metaMap[slug];
  if (!meta) notFound();

  if (slug === "cdoe") {
    
  return (
      <div>
        {/* 1. Full-Width Campus Photo Hero Banner (Figma About CDOE Redesign) */}
        <section
          className="relative bg-cover bg-center text-white"
          style={{
            backgroundImage: `url('${assetPath("/images/generated/campus-overview.jpg")}')`,
          }}
        >
          <div className="flex min-h-[260px] items-center bg-[#142136]/75 py-16 lg:min-h-[340px] lg:py-20">
            <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
              <h1 className="max-w-2xl text-4xl font-extrabold leading-[1.1] tracking-tight text-white sm:text-5xl">
                Centre for Distance &amp;
                <br />
                Online Education
              </h1>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-white/90 sm:text-lg">
                A flexible path to recognised higher education â€” wherever life
                takes you.
              </p>
            </div>
          </div>
        </section>

        {/* 2. Overview Section */}
        <section className="bg-white py-16 lg:py-20">
          <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
            <div className="lg:col-span-6">
              <h2 className="text-3xl font-extrabold leading-tight text-[#142136] sm:text-4xl">
                Education that fits your
                <br />
                ambition and your life.
              </h2>
              <p className="mt-5 text-sm leading-relaxed text-[#5A6577] sm:text-base">
                The Centre for Distance and Online Education (CDOE) at Assam
                down town University extends the university&apos;s academic
                experience to learners across India and beyond. Designed for
                people who need greater flexibility, the Centre makes quality
                higher education more accessible without compromising on academic
                rigour.
              </p>
              <p className="mt-4 text-sm leading-relaxed text-[#5A6577] sm:text-base">
                Through structured virtual classrooms, interactive learning
                resources and dedicated student support, learners can study
                around their personal and professional commitments while staying
                connected to their university.
              </p>
            </div>

            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-xl border border-[#E2E8F0]">
                <img
                  src={assetPath("/images/cdoe-overview.jpg")}
                  alt="Assam down town University Campus"
                  className="aspect-[16/10] w-full object-cover"
                />
              </div>
              <p className="mt-2.5 text-xs font-medium text-[#5A6577]">
                A university experience, made more accessible.
              </p>
            </div>
          </div>
        </section>

        {/* 3. Trust / Accreditation Strip */}
        <section className="border-y border-[#E2E8F0] bg-[#F7F8FC] py-6">
          <div className="mx-auto flex max-w-7xl flex-col justify-between gap-3 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
            <span className="text-sm font-extrabold text-[#142136]">
              A trusted academic foundation
            </span>
            <span className="text-xs font-medium text-[#5A6577] sm:text-sm">
              NAAC A+ accredited university &nbsp;â€¢&nbsp; UGC-DEB aligned
              programmes &nbsp;â€¢&nbsp; Learner-first online delivery
            </span>
          </div>
        </section>

        {/* 4. Dark Features / Pillars Section */}
        <section className="bg-[#142136] py-16 text-white lg:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-extrabold leading-tight text-white sm:text-4xl">
              A stronger learning experience.
              <br />
              Designed around your goals.
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#CBD5E1] sm:text-base">
              Combine the convenience of online learning with the academic
              support, interaction and practical focus that help you move
              forward.
            </p>

            <div className="mt-12 grid grid-cols-1 gap-x-12 gap-y-8 md:grid-cols-2">
              {[
                {
                  num: "01",
                  title: "Academic excellence",
                  desc: "Learn through UGC-DEB aligned programmes backed by the academic standards of Assam down town University.",
                },
                {
                  num: "02",
                  title: "Industry-relevant learning",
                  desc: "Build practical knowledge through curricula shaped around professional needs and changing industries.",
                },
                {
                  num: "03",
                  title: "Interactive digital learning",
                  desc: "Access structured study materials, digital content, video resources and online learning tools.",
                },
                {
                  num: "04",
                  title: "Live classes & faculty access",
                  desc: "Join live online sessions, ask questions and connect with faculty for timely academic guidance.",
                },
                {
                  num: "05",
                  title: "Personalised student support",
                  desc: "Get dedicated assistance, mentoring and support throughout your learning journey.",
                },
                {
                  num: "06",
                  title: "Career-focused development",
                  desc: "Strengthen your skills through practical learning, professional networks and career-oriented guidance.",
                },
              ].map((item) => (
                <div
                  key={item.num}
                  className="flex items-start gap-5 border-b border-white/12 pb-6"
                >
                  <span className="shrink-0 text-sm font-extrabold text-[#F5B814]">
                    {item.num}
                  </span>
                  <div>
                    <h3 className="text-base font-extrabold text-white">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#CBD5E1]">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 5. Support at Every Step of Your Journey */}
        <section className="bg-white py-16 lg:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-extrabold text-[#142136] sm:text-4xl">
              Support at every step of your journey
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#5A6577] sm:text-base">
              A connected online experience brings together flexible study,
              meaningful interaction and guidance when you need it.
            </p>

            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
              {[
                {
                  num: "01",
                  title: "Learn on your schedule",
                  desc: "Access digital study resources and structured learning materials designed to support independent study.",
                },
                {
                  num: "02",
                  title: "Stay connected",
                  desc: "Participate in live online classes and interactive contact sessions with faculty.",
                },
                {
                  num: "03",
                  title: "Move forward with support",
                  desc: "Receive dedicated academic assistance and guidance as you progress through your programme.",
                },
              ].map((card) => (
                <div
                  key={card.num}
                  className="flex flex-col justify-between rounded-xl bg-[#F7F8FC] p-7"
                >
                  <div>
                    <div className="text-xs font-extrabold text-[#5A6577]">
                      {card.num}
                    </div>
                    <h3 className="mt-4 text-lg font-extrabold text-[#142136]">
                      {card.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#5A6577]">
                      {card.desc}
                    </p>
                  </div>
                  <div className="mt-6 h-[3px] w-8 bg-[#F5B814]" />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 6. Bottom Amber/Gold CTA Banner */}
        <section className="bg-[#F5B814] py-12">
          <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
            <div>
              <h2 className="text-2xl font-extrabold text-[#142136] sm:text-3xl">
                Ready to take the next step?
              </h2>
              <p className="mt-1.5 text-sm font-medium text-[#142136]/85">
                Explore programmes that fit your ambitions and your schedule.
              </p>
            </div>
            <Link
              href="/#programmes"
              className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-[#232B99] px-6 py-3.5 text-sm font-bold text-white transition hover:bg-[#1b227a]"
            >
              <span>Explore Programmes</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </section>
      </div>
    );
  }

  if (slug === "vision-mission") {
    const missions = [
      {
        num: "01",
        title: "Create relevant, well-rounded curricula",
        desc: "Design programmes that respond to local, regional, national and international needs, preparing graduates with diverse and well-rounded knowledge.",
      },
      {
        num: "02",
        title: "Make education inclusive and value-led",
        desc: "Bring together learners from varied socio-economic backgrounds and provide value-based education that supports personal growth, academic strength and confidence.",
      },
      {
        num: "03",
        title: "Enable meaningful career outcomes",
        desc: "Help students build successful careers through skill-based, innovative education and strong connections with industry.",
      },
      {
        num: "04",
        title: "Inspire future professionals and leaders",
        desc: "Become a preferred destination for young people who aspire to develop into capable professionals through multidisciplinary learning and service to society.",
      },
      {
        num: "05",
        title: "Cultivate a globally aware outlook",
        desc: "Create an inspiring intellectual environment that encourages learners to engage with leading institutions and contribute to issues such as sustainable development, climate action and global harmony.",
      },
      {
        num: "06",
        title: "Advance knowledge through research",
        desc: "Build a reputation for generating new knowledge through high-quality, interdisciplinary research that contributes to the betterment of society.",
      },
      {
        num: "07",
        title: "Strengthen our academic community",
        desc: "Support the growth and excellence of AdtU's educators, researchers, innovators and wider university community.",
      },
      {
        num: "08",
        title: "Evolve with a changing world",
        desc: "Respond to the changing needs of students and society, bringing national and global perspectives into our work while staying true to our foundational values.",
      },
    ];

    
  return (
      <div>
        {/* 1. Campus Photo Hero Banner */}
        <section
          className="relative bg-cover bg-center text-white"
          style={{
            backgroundImage: `url('${assetPath("/images/generated/campus-overview.jpg")}')`,
          }}
        >
          <div className="flex min-h-[260px] items-center bg-[#162238]/75 py-16 lg:min-h-[340px] lg:py-20">
            <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
              <div className="text-xs font-extrabold uppercase tracking-widest text-[#E5A91A]">
                ASSAM DOWN TOWN UNIVERSITY / ABOUT US
              </div>
              <h1 className="mt-3 text-4xl font-extrabold leading-tight text-white sm:text-5xl">
                Vision &amp; Mission
              </h1>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-white/90 sm:text-lg">
                Our long-term purpose and guiding principles for accessible,
                learner-centred higher education.
              </p>
            </div>
          </div>
        </section>

        {/* 2. Vision Section (2-Column Split) */}
        <section className="bg-white py-16 lg:py-20">
          <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
            <div className="lg:col-span-5">
              <h2 className="text-3xl font-extrabold leading-tight text-[#131B2E] sm:text-4xl">
                A vision rooted in possibility and progress.
              </h2>
              <p className="mt-5 text-sm leading-relaxed text-[#5A6577] sm:text-base">
                To emerge as a globally recognised university from the North
                Eastern region of India, committed to the holistic development
                of students and to making society better.
              </p>
            </div>

            <div className="lg:col-span-7">
              <div className="overflow-hidden rounded-xl border border-[#E2E8F0]">
                <img
                  src={assetPath("/images/generated/hero-learners.jpg")}
                  alt="Students learning together"
                  className="aspect-[16/10] w-full object-cover"
                />
              </div>
              <p className="mt-2.5 text-xs font-medium text-[#5A6577]">
                Learning together. Growing together. Creating a better tomorrow.
              </p>
            </div>
          </div>
        </section>

        {/* 3. Mission Section (Full-Width Dark Navy #162238, 2x4 Grid) */}
        <section className="bg-[#162238] py-16 text-white lg:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-extrabold text-white sm:text-4xl">
              Our mission, in action
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#B0BAC9] sm:text-base">
              The principles that shape our learning environment, our community
              and our contribution to society.
            </p>

            <div className="mt-12 grid grid-cols-1 gap-x-12 gap-y-10 md:grid-cols-2">
              {missions.map((m) => (
                <div
                  key={m.num}
                  className="flex items-start gap-4 border-t border-[#2A374D] pt-6"
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#2B389C] text-xs font-extrabold text-white">
                    {m.num}
                  </span>
                  <div>
                    <h3 className="text-base font-extrabold text-white">
                      {m.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#B0BAC9]">
                      {m.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 4. Purpose / Values Strip */}
        <section className="bg-white py-12">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-extrabold text-[#131B2E]">
              One purpose. Shared progress.
            </h2>
            <p className="mt-2.5 text-sm font-medium text-[#5A6577]">
              Academic excellence &nbsp;â€¢&nbsp; Inclusion &nbsp;â€¢&nbsp;
              Innovation &nbsp;â€¢&nbsp; Research &nbsp;â€¢&nbsp; Social
              responsibility
            </p>
          </div>
        </section>

        {/* 5. Bottom Amber/Gold CTA Banner */}
        <section className="bg-[#F5B700] py-12">
          <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
            <div>
              <h2 className="text-2xl font-extrabold text-[#131B2E] sm:text-3xl">
                Be part of a better tomorrow.
              </h2>
              <p className="mt-1.5 text-sm font-medium text-[#131B2E]/85">
                Discover a university community driven by learning, purpose and
                progress.
              </p>
            </div>
            <Link
              href="/#programmes"
              className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-[#232B8D] px-6 py-3.5 text-sm font-bold text-white transition hover:bg-[#1a2170]"
            >
              <span>Explore Programmes</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </section>
      </div>
    );
  }

  if (slug === "core-values") {
    const values = [
      "Human Dignity, Empathy and Humility",
      "Academic Integrity, Excellence and Leadership",
      "Interdisciplinary Approaches, Excel in Research, Innovation and Entrepreneurship",
      "Diversity, Inclusivity, and Social Responsibility",
      "Collective, Co-ordinated and Co-operative Endeavors",
    ];

    
  return (
      <div>
        {/* 1. Campus Photo Hero Banner */}
        <section
          className="relative bg-cover bg-center text-white"
          style={{
            backgroundImage: `url('${assetPath("/images/generated/campus-overview.jpg")}')`,
          }}
        >
          <div className="flex min-h-[260px] items-center bg-[#162238]/75 py-16 lg:min-h-[340px] lg:py-20">
            <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
              <h1 className="text-4xl font-extrabold leading-tight text-white sm:text-5xl">
                AdtU Core Values
              </h1>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-white/90 sm:text-lg">
                The foundational principles shaping integrity, inclusivity, and
                academic excellence across our learning community.
              </p>
            </div>
          </div>
        </section>

        {/* 2. Core Values 2-Column Split */}
        <section className="bg-white py-16 lg:py-20">
          <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
            <div className="lg:col-span-5">
              <h2 className="text-3xl font-extrabold text-[#131B2E]">
                Core Values
              </h2>
              <p className="mt-2.5 text-sm text-[#5A6577]">
                AdtU operates with the following Core Values
              </p>

              <ul className="mt-6 space-y-4">
                {values.map((val) => (
                  <li key={val} className="flex items-start gap-3">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#2E7D32]" />
                    <span className="text-sm leading-relaxed text-[#475569]">
                      {val}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-7">
              <img
                src="/images/generated/hero-learners.jpg"
                alt="AdtU Online Learning Community"
                className="aspect-[16/10] w-full object-cover"
              />
            </div>
          </div>
        </section>
      </div>
    );
  }

  if (slug === "leadership") {
    return (
      <div className="bg-[#F8FAFC]">
        {/* 1. Centered Campus Photo Hero Banner (Figma node-id=13-65) */}
        <section
          className="relative bg-cover bg-center text-white"
          style={{
            backgroundImage: `url('${assetPath("/images/generated/campus-overview.jpg")}')`,
          }}
        >
          <div className="flex min-h-[260px] items-center bg-[#162238]/75 py-16 lg:min-h-[340px] lg:py-20">
            <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
              <h1 className="text-4xl font-extrabold leading-tight text-white sm:text-5xl">
                Leadership
              </h1>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-white/90 sm:text-lg">
                Meet the academic and executive leaders guiding Assam down town
                University forward.
              </p>
            </div>
          </div>
        </section>

        {/* 2. Alternating Zig-Zag Horizontal Leadership Cards */}
        <section className="mx-auto max-w-7xl space-y-8 px-4 py-16 sm:px-6 lg:px-8">
          {leadershipProfiles.map((leader, idx) => {
            const portraitRight = idx % 2 === 1;
            return (
              <div
                key={leader.name}
                className="flex flex-col items-stretch gap-6 rounded-xl border border-[#E2E8F0] bg-white p-6 shadow-xs sm:p-8 lg:flex-row lg:items-center lg:gap-10"
              >
                {/* Portrait Box with Dark Navy Bottom Role Bar */}
                <div
                  className={`w-full shrink-0 overflow-hidden rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] sm:w-64 lg:w-68 ${
                    portraitRight ? "lg:order-2" : "lg:order-1"
                  }`}
                >
                  {leader.image ? (
                    <img
                      src={assetPath(leader.image)}
                      alt={leader.name}
                      className="h-64 w-full object-cover object-top"
                    />
                  ) : (
                    <div className="flex h-64 w-full items-center justify-center bg-[#EEF2FF] text-4xl font-extrabold text-[#162238]">
                      {getInitials(leader.name)}
                    </div>
                  )}
                  <div className="bg-[#162238] px-4 py-2.5 text-left text-xs font-extrabold text-[#F5B700]">
                    {leader.role}
                  </div>
                </div>

                {/* Text Column */}
                <div
                  className={`flex flex-1 flex-col justify-between ${
                    portraitRight ? "lg:order-1" : "lg:order-2"
                  }`}
                >
                  <div>
                    <h2 className="text-xl font-extrabold text-[#131B2E] sm:text-2xl">
                      {leader.name}
                    </h2>
                    <p className="mt-3 text-sm leading-relaxed text-[#475569]">
                      {leader.bio}
                    </p>
                  </div>

                  {leader.email && (
                    <div className="mt-5 pt-2">
                      <a
                        href={`mailto:${leader.email}`}
                        className="text-sm font-semibold text-[#2B389C] hover:underline"
                      >
                        Email: {leader.email}
                      </a>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </section>
      </div>
    );
  }

  if (slug === "our-team") {
    return (
      <div className="bg-white">
        {/* 1. Centered Campus Photo Hero Banner (Figma node-id=22-29) */}
        <section
          className="relative bg-cover bg-center text-white"
          style={{
            backgroundImage: `url('${assetPath("/images/generated/campus-overview.jpg")}')`,
          }}
        >
          <div className="flex min-h-[260px] items-center bg-[#0A1226]/55 py-16 lg:min-h-[340px] lg:py-20">
            <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
              <h1 className="text-4xl font-extrabold leading-tight text-white sm:text-5xl">
                Our Team
              </h1>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-white/90 sm:text-lg">
                Dedicated CDOE directors, faculty members, and administrative
                staff supporting every learner.
              </p>
            </div>
          </div>
        </section>

        {/* 2. CDOE Leadership 2-Column Grid (7 Cards, 7th Centered in Row 4) */}
        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {cdoeLeadership.map((person, idx) => {
              const isLastOdd =
                idx === cdoeLeadership.length - 1 &&
                cdoeLeadership.length % 2 === 1;
              return (
                <div
                  key={person.name}
                  className={`rounded-xl border-2 border-[#DBE3ED] bg-white p-6 text-left shadow-xs ${
                    isLastOdd
                      ? "md:col-span-2 md:w-[calc(50%-0.5rem)]"
                      : ""
                  }`}
                >
                  <div className="mx-auto aspect-square w-full overflow-hidden rounded-lg bg-[#F0F2F7]">
                    <img
                      src={assetPath(person.image)}
                      alt={person.name}
                      className="h-full w-full object-cover object-top"
                    />
                  </div>
                  <h2 className="mt-5 text-lg font-extrabold text-[#1F2B57]">
                    {person.name}
                  </h2>
                  <p className="mt-1.5 text-sm font-medium text-[#596680]">
                    {person.role}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* 3. Faculty & Administration 2-Column Accordions */}
        <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
          <TeamAccordions />
        </section>
      </div>
    );
  }

  const stages = [
    {
      num: "01",
      title: "Program and Content Development",
      desc: "The process begins with strategic marketing and outreach activities. Interested learners apply, and eligible candidates are admitted following the defined admission criteria. Once admitted, students are officially enrolled in the programme.",
    },
    {
      num: "02",
      title: "LMS Portal Setup and Content",
      desc: "All academic resources—including e-SLM, video lectures, live class links, discussion forums, assignments, and notices—are uploaded to the Learning Management System (LMS). The LMS acts as the central platform for teaching, learning, communication, and assessment.",
    },
    {
      num: "03",
      title: "Student Onboarding and Engagement",
      desc: "Students are provided with LMS login credentials and guided on how to access the portal. Engagement is ensured through structured programs such as induction programs, orientation sessions by program coordinators, and mentor-led orientation programs to familiarize learners with the academic and digital ecosystem.",
    },
    {
      num: "04",
      title: "Teaching-Learning Process",
      desc: "Learners access and download study materials from the LMS, watch recorded video lectures, and participate in live online classes. Doubts are clarified through discussion forums, live interaction sessions, and mentor-mentee meetings. Students also provide regular feedback during mentor-mentee sessions to improve learning quality.",
    },
    {
      num: "05",
      title: "Student Support System",
      desc: "A dedicated student support system provides continuous assistance throughout the course lifecycle. Support includes academic guidance, technical help for LMS access and general administrative support, ensuring a smooth learning experience from admission to course completion.",
    },
    {
      num: "06",
      title: "Assessment and Examination",
      desc: "Assignments, quiz etc are submitted through the LMS portal. Exam notices and admit cards are uploaded on the LMS, and learners appear for online proctored examinations as scheduled.",
    },
  ];

  return (
    <div className="bg-white">
      {/* 1. Left-Aligned Campus Photo Hero Banner (Figma node-id=34-56) */}
      <section
        className="relative bg-cover bg-center text-white"
        style={{
          backgroundImage: `url('${assetPath("/images/generated/campus-overview.jpg")}')`,
        }}
      >
        <div className="flex min-h-[260px] items-center bg-[#0A1226]/55 py-16 lg:min-h-[340px] lg:py-20">
          <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
            <h1 className="text-4xl font-extrabold leading-tight text-white sm:text-5xl">
              Strategy Plan for Online Delivery
            </h1>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-white/90 sm:text-lg">
              A structured seven-stage framework guiding every learner from
              enrolment to graduation.
            </p>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl space-y-6 px-4 py-12 sm:px-6 lg:px-8 lg:py-14">
        {/* 2. Intro Card ("Our Process") */}
        <section className="rounded-2xl bg-[#EDF0FD] p-6 sm:p-8">
          <h2 className="text-2xl font-extrabold text-[#182438]">Our Process</h2>
          <p className="mt-2 max-w-4xl text-sm leading-relaxed text-[#5F6B85]">
            A structured online learning journey that guides students from
            programme enrolment through teaching, assessment, results and
            continuous improvement.
          </p>
        </section>

        {/* 3. Dark Lifecycle Summary Band */}
        <section className="flex flex-col justify-between gap-3 rounded-xl bg-[#182438] px-6 py-4 text-white lg:flex-row lg:items-center">
          <span className="text-xs font-extrabold uppercase tracking-wider text-white">
            7 CONNECTED STAGES
          </span>
          <span className="text-xs font-bold tracking-wider text-[#F5B400]">
            ENROL &rarr; PREPARE &rarr; ONBOARD &rarr; LEARN &rarr; SUPPORT &rarr;
            ASSESS &rarr; RESULTS
          </span>
        </section>

        {/* 4. Stages 01–06 (2-Column Grid) */}
        <section className="grid grid-cols-1 gap-6 pt-2 md:grid-cols-2">
          {stages.map((st) => (
            <div
              key={st.num}
              className="rounded-xl border border-[#E2E8F0] bg-white p-6 shadow-xs sm:p-7"
            >
              <span className="inline-block rounded-lg bg-[#EDF0FD] px-3 py-1.5 text-sm font-extrabold text-[#242B9B]">
                {st.num}
              </span>
              <div className="mt-4 h-[3px] w-10 bg-[#F5B400]" />
              <h3 className="mt-4 text-lg font-extrabold text-[#182438]">
                {st.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#5F6B85]">
                {st.desc}
              </p>
            </div>
          ))}
        </section>

        {/* 5. Stage 07: Full-Width Dark Featured Card ("Results") */}
        <section className="rounded-xl bg-[#182438] p-6 text-white sm:p-8">
          <div className="flex flex-col items-start gap-5 sm:flex-row">
            <span className="inline-block shrink-0 rounded-lg bg-[#F5B400] px-3.5 py-2 text-sm font-extrabold text-[#182438]">
              07
            </span>
            <div>
              <h2 className="text-xl font-extrabold text-white">Results</h2>
              <p className="mt-2 text-sm leading-relaxed text-white/85">
                Examination results are declared through the LMS portal. Learners
                who successfully pass the programme receive their certificates
                digitally or physically as per institutional policy. The
                programme concludes with feedback collection and documentation for
                continuous improvement.
              </p>
              <div className="mt-4 text-xs font-extrabold uppercase tracking-wider text-[#F5B400]">
                FROM ENROLMENT TO CONTINUOUS IMPROVEMENT
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
