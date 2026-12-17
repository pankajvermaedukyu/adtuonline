"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import { ChevronDown, Menu, X } from "lucide-react";
import { siteConfig } from "@/data/siteConfig";
import { mainNavigation } from "@/data/navigation";
import { ApplyTriggerButton } from "@/components/ApplyModalProvider";
import { assetPath } from "@/lib/assetPath";

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleMouseEnter = (label: string) => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    setOpenDropdown(label);
  };

  const handleMouseLeave = () => {
    closeTimerRef.current = setTimeout(() => {
      setOpenDropdown(null);
    }, 120);
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-white shadow-sm">
      {/* Minimal Clean Navbar (Matches Figma Prototype) */}
      <div className="border-b border-[#e6e3f1] bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-8">
          {/* Brand Logo */}
          <Link href="/" className="flex shrink-0 items-center gap-2.5">
            <img
              src={assetPath("/images/brand/AdtU-Online-logo.svg")}
              alt={siteConfig.brandName}
              className="h-10 w-auto"
            />
          </Link>

          {/* Center Primary Nav */}
          <div className="hidden flex-1 items-center justify-center lg:flex">
            <nav className="flex items-center gap-5 text-sm font-semibold text-[#192335]">
              {mainNavigation.map((item) => {
                const isOpen = openDropdown === item.label;
                return item.children ? (
                  <div
                    key={item.label}
                    className="relative"
                    onMouseEnter={() => handleMouseEnter(item.label)}
                    onMouseLeave={handleMouseLeave}
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      className={`flex items-center gap-1 rounded-lg px-2.5 py-1.5 transition-colors duration-200 ${
                        isOpen
                          ? "bg-[#ffd452] text-[#192335]"
                          : "hover:bg-[#ffd452] hover:text-[#333333]"
                      }`}
                      onClick={() =>
                        setOpenDropdown(isOpen ? null : item.label)
                      }
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        className={`h-3.5 w-3.5 transition-transform duration-200 ease-out ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>

                    {/* Hover bridge (pt-2) + smooth opacity/translate/scale dropdown */}
                    <div
                      className={`absolute left-0 top-full z-50 w-64 origin-top pt-2 transition-all duration-200 ease-out ${
                        isOpen
                          ? "pointer-events-auto translate-y-0 scale-100 opacity-100"
                          : "pointer-events-none -translate-y-1.5 scale-95 opacity-0"
                      }`}
                    >
                      <div className="rounded-xl border border-[#e6e3f1] bg-white p-2 shadow-xl">
                        {item.children.map((child) => (
                          <Link
                            key={child.href}
                            href={child.href}
                            onClick={() => setOpenDropdown(null)}
                            className="block rounded-lg px-3 py-2 text-sm font-semibold text-[#333333] transition-colors duration-150 hover:bg-[#ffd452]"
                          >
                            {child.label}
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>
                ) : (
                  <Link
                    key={item.label}
                    href={item.href}
                    className="rounded-lg px-2.5 py-1.5 transition-colors duration-200 hover:bg-[#ffd452] hover:text-[#333333]"
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>
          </div>

          {/* Primary Blue CTA */}
          <div className="hidden items-center gap-3 lg:flex">
            <ApplyTriggerButton className="rounded-lg bg-[#3b5bdb] px-5 py-2.5 text-xs font-bold text-white shadow-xs transition-colors duration-200 hover:bg-[#2f49c6]">
              Admission Open {siteConfig.admissionCycle}
            </ApplyTriggerButton>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            aria-label="Toggle Menu"
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen(!mobileOpen)}
            className="rounded-lg border border-[#e6e3f1] p-2 text-[#192335] transition-colors duration-200 hover:bg-[#f5f7fa] lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Smooth Mobile Drawer */}
      <div
        className={`overflow-hidden border-b border-[#e6e3f1] bg-white transition-all duration-300 ease-out lg:hidden ${
          mobileOpen ? "max-h-[85vh] opacity-100" : "max-h-0 border-b-0 opacity-0"
        }`}
      >
        <div className="space-y-2 px-4 py-4">
          {mainNavigation.map((item) => (
            <div key={item.label} className="border-b border-[#f2f5f9] pb-2">
              {item.children ? (
                <div>
                  <div className="py-1 text-sm font-bold text-[#192335]">
                    {item.label}
                  </div>
                  <div className="ml-3 space-y-1">
                    {item.children.map((child) => (
                      <Link
                        key={child.href}
                        href={child.href}
                        onClick={() => setMobileOpen(false)}
                        className="block py-1 text-sm text-[#6b7385] transition-colors hover:text-[#282673]"
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                </div>
              ) : (
                <Link
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="block py-1 text-sm font-bold text-[#192335] transition-colors hover:text-[#282673]"
                >
                  {item.label}
                </Link>
              )}
            </div>
          ))}

          <ApplyTriggerButton
            onAfterClick={() => setMobileOpen(false)}
            className="mt-4 block w-full rounded-xl bg-[#3b5bdb] px-4 py-3 text-center text-sm font-bold text-white transition-colors hover:bg-[#2f49c6]"
          >
            Admission Open {siteConfig.admissionCycle}
          </ApplyTriggerButton>
        </div>
      </div>
    </header>
  );
}
