import React from "react";
import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { ciqaData } from "@/data/pagesContent";

export const metadata: Metadata = {
  title: "CIQA — Centre for Internal Quality Assurance",
  description:
    "Quality assurance framework, objectives, and CIQA committee governance for AdtU Online.",
};

export default function CiqaPage() {
  return (
    <div>
      <PageHeader
        breadcrumb="CIQA at AdtU"
        title="Centre for Internal Quality Assurance (CIQA)"
        subtitle="Ensuring academic rigor, UGC-DEB compliance, and continuous quality improvement in online education."
      />
      <div className="mx-auto max-w-7xl space-y-8 px-4 py-14 sm:px-6 lg:px-8">
        <section className="rounded-2xl border-l-4 border-[#fcca0a] bg-[#192335] p-8 text-white">
          <h2 className="text-xl font-extrabold text-[#fcca0a]">CIQA Vision</h2>
          <p className="mt-3 text-sm leading-relaxed text-white/90">{ciqaData.vision}</p>
        </section>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <section className="rounded-2xl border border-[#e6e3f1] bg-white p-6 shadow-xs">
            <h2 className="text-lg font-extrabold text-[#192335]">CIQA Missions</h2>
            <ul className="mt-4 space-y-3 text-sm text-[#6b7385]">
              {ciqaData.missions.map((m) => (
                <li key={m} className="flex items-start gap-2.5">
                  <span className="mt-1.5 h-2 w-2 shrink-0 bg-[#282673]" />
                  <span>{m}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="rounded-2xl border border-[#e6e3f1] bg-white p-6 shadow-xs">
            <h2 className="text-lg font-extrabold text-[#192335]">Broad Objectives</h2>
            <ul className="mt-4 space-y-3 text-sm text-[#6b7385]">
              {ciqaData.objectives.map((o) => (
                <li key={o} className="flex items-start gap-2.5">
                  <span className="mt-1.5 h-2 w-2 shrink-0 bg-[#fcca0a]" />
                  <span>{o}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>

        <section className="overflow-hidden rounded-2xl border border-[#e6e3f1] bg-white shadow-xs">
          <div className="border-b border-[#e6e3f1] bg-[#f5f7fa] px-6 py-4">
            <h2 className="text-lg font-extrabold text-[#192335]">
              Composition of CIQA Committee
            </h2>
          </div>
          <table className="w-full text-left text-sm">
            <thead className="border-b border-[#f2f5f9] text-[#192335]">
              <tr>
                <th className="px-6 py-3.5 font-bold">Member</th>
                <th className="px-6 py-3.5 font-bold">Role / Affiliation</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#f2f5f9]">
              {ciqaData.committee.map((member) => (
                <tr key={member.name}>
                  <td className="px-6 py-3.5 font-semibold text-[#192335]">
                    {member.name}
                  </td>
                  <td className="px-6 py-3.5 text-[#6b7385]">{member.role}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      </div>
    </div>
  );
}
