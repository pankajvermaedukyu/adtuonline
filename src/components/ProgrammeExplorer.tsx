import React from "react";
import type { ProgrammeData } from "@/data/programmes";

const ordinalSemesterNames = [
  "First Semester",
  "Second Semester",
  "Third Semester",
  "Fourth Semester",
  "Fifth Semester",
  "Sixth Semester",
];

function formatSemesterLabel(sem: string): string {
  const normalized = sem.trim().toLowerCase();
  if (normalized.includes("3–6") || normalized.includes("3-6")) {
    return "Third – Sixth Semester";
  }
  if (normalized.includes("3")) return "Third Semester";
  if (normalized.includes("4")) return "Fourth Semester";
  if (normalized.includes("5")) return "Fifth Semester";
  if (normalized.includes("6")) return "Sixth Semester";
  return sem;
}

export function ProgrammeExplorer({ programme }: { programme: ProgrammeData }) {
  const structureSubtitle =
    programme.slug === "mba"
      ? "Learners will be allowed to select any two specializations during the third semester. Once selected, the same will continue in 4th semester."
      : `Learners select a specialization track during the third semester and continue it through the remaining semesters of the ${programme.shortTitle}.`;

  const expertiseSubtitle = `Specializations within the ${programme.shortTitle} are designed to align academic theories with real-world industry practices. Each pathway combines foundational principles with advanced domain expertise preparing you to thrive in diverse organizational environments and leadership roles.`;

  return (
    <div className="space-y-6">
      {/* 1. Programme Structure (2-Column Grid, All Semesters Visible, No Tabs) */}
      <section className="rounded-xl border border-[#E2E8F0] bg-white p-6 sm:p-7">
        <h2 className="text-xl font-extrabold text-[#172243]">
          Programme Structure
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-[#64748B]">
          {structureSubtitle}
        </p>

        <div className="mt-6 grid grid-cols-1 items-start gap-4 md:grid-cols-2">
          {programme.curriculum.map((sem, idx) => (
            <div
              key={sem.semester}
              className="rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-5"
            >
              <h3 className="text-sm font-bold text-[#172243]">
                {ordinalSemesterNames[idx] ?? sem.semester}
              </h3>

              <ul className="mt-4 space-y-2.5">
                {sem.subjects.map((subject) => (
                  <li
                    key={subject.name}
                    className="flex items-start justify-between gap-3"
                  >
                    <div className="flex items-start gap-2.5">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-xs bg-[#10B981]" />
                      <span className="text-[13px] leading-snug font-medium text-[#334155]">
                        {subject.name}
                      </span>
                    </div>
                    <span className="shrink-0 whitespace-nowrap text-xs font-medium text-[#64748B]">
                      {subject.credits} Credits
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* 2. Choose your area of expertise (2x2 Grid, All Specializations Visible, No Tabs) */}
      <section className="rounded-xl border border-[#E2E8F0] bg-white p-6 sm:p-7">
        <h2 className="text-xl font-extrabold text-[#172243]">
          Choose your area of expertise
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-[#64748B]">
          {expertiseSubtitle}
        </p>

        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
          {programme.specializations.map((spec) => (
            <div
              key={spec.name}
              className="rounded-lg border border-[#E2E8F0] bg-white p-5"
            >
              <h3 className="text-base font-extrabold text-[#172243]">
                {spec.name}
              </h3>

              <div className="mt-4 space-y-4">
                {spec.electivesBySemester.map((grp) => (
                  <div key={grp.semester}>
                    <div className="text-xs font-medium text-[#64748B]">
                      {formatSemesterLabel(grp.semester)}
                    </div>
                    <ul className="mt-1.5 space-y-1 text-[13px] font-medium text-[#334155]">
                      {grp.electives.map((el) => (
                        <li key={el}>{el}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
