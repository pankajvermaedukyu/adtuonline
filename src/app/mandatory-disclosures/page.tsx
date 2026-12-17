import React from "react";
import type { Metadata } from "next";
import { FileCheck2 } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { statutoryOfficers } from "@/data/pagesContent";

export const metadata: Metadata = {
  title: "Mandatory Disclosures",
  description: "Statutory officers, UGC-DEB approvals, and institutional disclosures.",
};

const regulatoryDocs = [
  "UGC-DEB Approval & Entitlement Letter",
  "CDOE Application & Institutional Information",
  "Statutory Affidavit 1 & Affidavit 2",
  "Undertaking & Compliance Declaration",
];

export default function MandatoryDisclosuresPage() {
  return (
    <div>
      <PageHeader
        breadcrumb="Mandatory Disclosures"
        title="Mandatory Disclosures"
        subtitle="Statutory officer contacts and UGC-DEB regulatory compliance disclosures."
      />
      <div className="mx-auto max-w-7xl space-y-10 px-4 py-14 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-2xl border border-[#e6e3f1] bg-white shadow-xs">
          <table className="w-full text-left text-sm">
            <thead className="bg-[#f5f7fa] text-[#192335]">
              <tr>
                <th className="px-6 py-4 font-bold">Statutory Position</th>
                <th className="px-6 py-4 font-bold">Officer Name</th>
                <th className="px-6 py-4 font-bold">Official Email</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#f2f5f9]">
              {statutoryOfficers.map((o) => (
                <tr key={o.position}>
                  <td className="px-6 py-4 font-bold text-[#192335]">{o.position}</td>
                  <td className="px-6 py-4 text-[#273041]">{o.name}</td>
                  <td className="px-6 py-4 font-medium text-[#282673]">{o.email}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <section>
          <h2 className="text-xl font-extrabold text-[#192335]">
            Regulatory &amp; Statutory Documents
          </h2>
          <p className="mt-1 text-sm text-[#6b7385]">
            Place your official PDF approvals inside `/public/files/` and link each item
            below.
          </p>
          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {regulatoryDocs.map((doc) => (
              <div
                key={doc}
                className="flex items-center gap-3 rounded-2xl border border-[#e6e3f1] bg-white p-5 shadow-xs"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#eeeeff] text-[#282673]">
                  <FileCheck2 className="h-5 w-5" />
                </div>
                <span className="text-sm font-bold text-[#192335]">{doc}</span>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
