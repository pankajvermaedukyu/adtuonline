import React, { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHeader } from "@/components/PageHeader";
import { ApplyTriggerButton } from "@/components/ApplyModalProvider";

const admissionPages: Record<
  string,
  {
    title: string;
    breadcrumb: string;
    subtitle: string;
    blocks: { title: string; body: string }[];
  }
> = {
  "how-to-apply": {
    title: "How to Apply",
    breadcrumb: "Admission > How to Apply",
    subtitle: "10-step online admission workflow from registration to LMS access.",
    blocks: [
      { title: "01. Visit Official Website", body: "Explore our UGC-DEB entitled online degree programmes on the portal." },
      { title: "02. Choose Your Programme", body: "Select Online BBA, BCA, MBA, or MCA based on your career goals." },
      { title: "03. Check Eligibility", body: "Verify academic qualification criteria (10+2 for UG; Bachelor's degree for PG)." },
      { title: "04. Fill Application Form", body: "Register your applicant profile and enter accurate personal and academic details." },
      { title: "05. Upload Documents", body: "Upload academic transcripts, passport photograph, and government-issued ID." },
      { title: "06. Pay Application Fee", body: "Pay the ₹1,000 non-refundable application fee securely online." },
      { title: "07. Verification & Confirmation", body: "Admissions team verifies submitted credentials and issues provisional confirmation." },
      { title: "08. Pay Programme Fee", body: "Choose semester-wise installments or avail one-time lump-sum fee discounts." },
      { title: "09. Access LMS Portal", body: "Receive your official Student LMS credentials via registered email." },
      { title: "10. Start Academic Journey", body: "Attend live interactive classes, access recorded lectures, and connect with mentors." },
    ],
  },
  guidelines: {
    title: "Admission Guidelines",
    breadcrumb: "Admission > Admission Guidelines",
    subtitle: "Admission cycles, merit selection, refund policy, and international equivalence.",
    blocks: [
      { title: "Eligibility Criteria", body: "UG (BBA/BCA): 10+2 pass from any recognized board. PG (MBA/MCA): Bachelor's degree from a recognized university (MBA min 50%, 5% relaxation for SC/ST)." },
      { title: "Two Admission Cycles Annually", body: "Admissions are conducted twice every year in January and August cycles." },
      { title: "Merit-Based Selection", body: "Admission is granted on merit subject to verification of original academic records." },
      { title: "Fee Structure & Installments", body: "Non-refundable registration fee of ₹1,000 plus flexible semester or discounted one-time tuition." },
      { title: "Reservation Regulation", body: "Relaxation and reservation policies follow applicable state and UGC norms." },
      { title: "Cancellation & Refund Policy", body: "Partial refunds per UGC norms prior to programme commencement; no refunds after enrollment confirmation and LMS resource access." },
      { title: "International Admissions", body: "International applicants must provide Association of Indian Universities (AIU) equivalence." },
    ],
  },
  "evaluation-system": {
    title: "Evaluation System",
    breadcrumb: "Admission > Evaluation System",
    subtitle: "Balanced continuous internal assessment and AI-proctored end-semester examinations.",
    blocks: [
      { title: "Balanced Assessment Structure", body: "Combines continuous formative assessments during the semester with summative end-term examinations." },
      { title: "Internal Assessment", body: "Evaluated through LMS assignments, quizzes, case studies, and interactive participation." },
      { title: "End-Semester Examination", body: "Conducted 100% online via an AI-enabled remote proctored examination system." },
      { title: "Academic Integrity Ensured", body: "Strict identity verification, browser proctoring, and transparent credit-based grading aligned with UGC-DEB norms." },
    ],
  },
};

export function generateStaticParams() {
  return Object.keys(admissionPages).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const page = admissionPages[slug];
  if (!page) return { title: "Admission" };
  return { title: page.title, description: page.subtitle };
}

export default function AdmissionSubPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense fallback={<div className="min-h-screen bg-white" />}>
      <AdmissionSubPageContent params={params} />
    </Suspense>
  );
}

async function AdmissionSubPageContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const page = admissionPages[slug];
  if (!page) notFound();

  return (
    <div>
      <PageHeader
        breadcrumb={page.breadcrumb}
        title={page.title}
        subtitle={page.subtitle}
      />
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {page.blocks.map((b) => (
            <div
              key={b.title}
              className="rounded-2xl border border-[#e6e3f1] bg-white p-6 shadow-xs"
            >
              <h2 className="text-lg font-extrabold text-[#282673]">{b.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-[#6b7385]">{b.body}</p>
            </div>
          ))}
        </div>

        <div className="mt-10">
          <ApplyTriggerButton className="inline-block rounded-xl bg-[#dc3545] px-7 py-3.5 text-sm font-bold text-white transition hover:bg-[#bb2d3b]">
            Start Your Application
          </ApplyTriggerButton>
        </div>
      </div>
    </div>
  );
}
