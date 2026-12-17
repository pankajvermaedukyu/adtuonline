import React from "react";
import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { FaqAccordion } from "@/components/FaqAccordion";
import { fullFaqs } from "@/data/pagesContent";

export const metadata: Metadata = {
  title: "Frequently Asked Questions",
  description:
    "18 detailed answers about UGC-DEB approval, programmes, eligibility, LMS, proctored exams, and fees.",
};

export default function FaqPage() {
  return (
    <div>
      <PageHeader
        breadcrumb="FAQs"
        title="Frequently Asked Questions"
        subtitle="Everything you need to know about our UGC-entitled online degree programmes."
      />
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <FaqAccordion items={fullFaqs} />
      </div>
    </div>
  );
}
