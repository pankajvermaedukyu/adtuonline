"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import {
  administrativeStaff,
  facultyDepartments,
} from "@/data/pagesContent";

export function TeamAccordions() {
  const [openDept, setOpenDept] = useState<string | null>("Management");
  const [adminOpen, setAdminOpen] = useState(true);

  return (
    <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-2">
      {/* Left Column: Faculty (4 Accordions) */}
      <div>
        <h2 className="text-2xl font-bold text-[#141A24]">Faculty</h2>

        <div className="mt-5 space-y-3">
          {facultyDepartments.map((dept) => {
            const isOpen = openDept === dept.department;
            return (
              <div
                key={dept.department}
                className="overflow-hidden rounded-xl border border-[#DBE3ED] bg-white"
              >
                <button
                  type="button"
                  onClick={() =>
                    setOpenDept(isOpen ? null : dept.department)
                  }
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-bold text-[#1F2B57] transition hover:bg-[#F8FAFC]"
                >
                  <span>{dept.department}</span>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-[#596680] transition-transform duration-200 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {isOpen && (
                  <ul className="divide-y divide-[#EEF2F7] border-t border-[#EEF2F7] px-5">
                    {dept.members.map((member) => (
                      <li
                        key={member.name}
                        className="flex items-start gap-3 py-3.5"
                      >
                        <span className="mt-1.5 h-2 w-2 shrink-0 rounded-xs bg-[#1FC76B]" />
                        <div>
                          <div className="text-sm font-bold text-[#141A24]">
                            {member.name}
                          </div>
                          {member.qualification && (
                            <div className="mt-0.5 text-xs text-[#596680]">
                              {member.qualification}
                            </div>
                          )}
                        </div>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Right Column: Administration (1 Accordion, 17 Staff) */}
      <div>
        <h2 className="text-2xl font-bold text-[#141A24]">Administration</h2>

        <div className="mt-5 overflow-hidden rounded-xl border border-[#DBE3ED] bg-white">
          <button
            type="button"
            onClick={() => setAdminOpen(!adminOpen)}
            className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-bold text-[#1F2B57] transition hover:bg-[#F8FAFC]"
          >
            <span>Administrative Staff</span>
            <ChevronDown
              className={`h-4 w-4 shrink-0 text-[#596680] transition-transform duration-200 ${
                adminOpen ? "rotate-180" : ""
              }`}
            />
          </button>

          {adminOpen && (
            <ul className="divide-y divide-[#EEF2F7] border-t border-[#EEF2F7] px-5">
              {administrativeStaff.map((staffName) => (
                <li
                  key={staffName}
                  className="flex items-center gap-3 py-3 text-sm font-medium text-[#141A24]"
                >
                  <span className="h-2 w-2 shrink-0 rounded-xs bg-[#1FC76B]" />
                  <span>{staffName}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
