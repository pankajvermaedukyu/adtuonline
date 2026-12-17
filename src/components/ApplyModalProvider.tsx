"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  GraduationCap,
  PhoneCall,
  ShieldCheck,
  X,
} from "lucide-react";
import { programmes, type ProgrammeData } from "@/data/programmes";
import { siteConfig } from "@/data/siteConfig";

type ProgrammeSlug = ProgrammeData["slug"];

interface ApplyModalContextValue {
  openApplyModal: (defaultProgramme?: ProgrammeSlug) => void;
  closeApplyModal: () => void;
}

const ApplyModalContext = createContext<ApplyModalContextValue | null>(null);

export function useApplyModal() {
  const ctx = useContext(ApplyModalContext);
  if (!ctx) {
    throw new Error("useApplyModal must be used inside ApplyModalProvider");
  }
  return ctx;
}

export function ApplyTriggerButton({
  programme,
  className,
  children,
  onAfterClick,
}: {
  programme?: ProgrammeSlug;
  className?: string;
  children: React.ReactNode;
  onAfterClick?: () => void;
}) {
  const { openApplyModal } = useApplyModal();

  return (
    <button
      type="button"
      onClick={() => {
        onAfterClick?.();
        openApplyModal(programme);
      }}
      className={className}
    >
      {children}
    </button>
  );
}

export function ApplyModalProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [selectedSlug, setSelectedSlug] = useState<ProgrammeSlug>("mba");

  // Form fields
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [cityState, setCityState] = useState("");
  const [qualification, setQualification] = useState("Bachelor's Degree");
  const [passingYear, setPassingYear] = useState("2025");
  const [score, setScore] = useState("");
  const [paymentPlan, setPaymentPlan] = useState<"semester" | "onetime">(
    "semester"
  );
  const [referenceId, setReferenceId] = useState("ADTU-2027-4812");

  const openApplyModal = useCallback((defaultProgramme?: ProgrammeSlug) => {
    if (defaultProgramme) setSelectedSlug(defaultProgramme);
    setStep(1);
    setIsOpen(true);
  }, []);

  const closeApplyModal = useCallback(() => {
    setIsOpen(false);
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [isOpen]);

  const activeProgramme =
    programmes.find((p) => p.slug === selectedSlug) ?? programmes[0];

  const handleStep1Submit = (e: React.FormEvent) => {
    e.preventDefault();
    setStep(2);
  };

  const handleStep2Submit = (e: React.FormEvent) => {
    e.preventDefault();
    const suffix = Math.floor(1000 + Math.random() * 9000);
    setReferenceId(`ADTU-2027-${suffix}`);
    setStep(3);
  };

  return (
    <ApplyModalContext.Provider value={{ openApplyModal, closeApplyModal }}>
      {children}

      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#192335]/75 p-4 backdrop-blur-xs"
          onClick={closeApplyModal}
          role="dialog"
          aria-modal="true"
          aria-labelledby="apply-modal-title"
        >
          <div
            className="relative max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[#e6e3f1] bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top Modal Header */}
            <div className="flex items-start justify-between gap-4 border-b border-[#e6e3f1] bg-[#192335] px-6 py-5 text-white">
              <div>
                <div className="flex items-center gap-2">
                  <span className="rounded-md bg-[#fcca0a] px-2.5 py-0.5 text-[11px] font-extrabold text-[#000000]">
                    Admission {siteConfig.admissionCycle}
                  </span>
                  <span className="text-xs font-semibold text-white/75">
                    {siteConfig.brandName} • {siteConfig.accreditationBadge}
                  </span>
                </div>
                <h2
                  id="apply-modal-title"
                  className="mt-2 text-xl font-extrabold text-white sm:text-2xl"
                >
                  Online Degree Application
                </h2>
              </div>

              <button
                type="button"
                aria-label="Close application popup"
                onClick={closeApplyModal}
                className="rounded-lg border border-white/20 p-2 text-white transition hover:bg-white/10"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Step Progress Indicator */}
            {step !== 3 && (
              <div className="border-b border-[#f2f5f9] bg-[#f5f7fa] px-6 py-3">
                <div className="flex items-center justify-between text-xs font-bold">
                  <span
                    className={
                      step === 1 ? "text-[#282673]" : "text-[#3eb75e]"
                    }
                  >
                    1. Programme &amp; Contact Details
                  </span>
                  <span
                    className={
                      step === 2 ? "text-[#282673]" : "text-[#6b7385]"
                    }
                  >
                    2. Qualification &amp; Fee Plan
                  </span>
                </div>
                <div className="mt-2 h-1.5 w-full overflow-hidden rounded-sm bg-[#e6e3f1]">
                  <div
                    className="h-full bg-[#282673] transition-all"
                    style={{ width: step === 1 ? "50%" : "100%" }}
                  />
                </div>
              </div>
            )}

            <div className="p-6">
              {/* STEP 1 */}
              {step === 1 && (
                <form onSubmit={handleStep1Submit} className="space-y-5">
                  {/* Programme Quick Selector */}
                  <div>
                    <label className="mb-2 block text-xs font-extrabold uppercase tracking-wider text-[#192335]">
                      Select Degree Programme
                    </label>
                    <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                      {programmes.map((p) => {
                        const active = p.slug === selectedSlug;
                        return (
                          <button
                            key={p.slug}
                            type="button"
                            onClick={() => setSelectedSlug(p.slug)}
                            className={`rounded-xl border px-3 py-2.5 text-left transition ${
                              active
                                ? "border-[#282673] bg-[#282673] text-white"
                                : "border-[#e6e3f1] bg-[#f5f7fa] text-[#192335] hover:border-[#282673]"
                            }`}
                          >
                            <div className="text-xs font-extrabold uppercase">
                              {p.slug}
                            </div>
                            <div
                              className={`text-[11px] ${
                                active ? "text-white/80" : "text-[#6b7385]"
                              }`}
                            >
                              {p.duration.split(" ")[0]} Years
                            </div>
                          </button>
                        );
                      })}
                    </div>

                    {/* Live Programme Summary Strip */}
                    <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#e6e3f1] bg-[#fff8dc] px-4 py-2.5 text-xs">
                      <div className="flex items-center gap-2 font-bold text-[#192335]">
                        <GraduationCap className="h-4 w-4 text-[#282673]" />
                        <span>{activeProgramme.fullTitle}</span>
                      </div>
                      <span className="font-extrabold text-[#282673]">
                        Fee: {activeProgramme.feeSummary.totalFee}
                      </span>
                    </div>
                  </div>

                  {/* Personal Fields */}
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-1 block text-xs font-bold text-[#192335]">
                        Full Name *
                      </label>
                      <input
                        required
                        type="text"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="Enter applicant name"
                        className="w-full rounded-xl border border-[#e6e3f1] px-4 py-2.5 text-sm text-[#192335] outline-none focus:border-[#282673]"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-bold text-[#192335]">
                        Email Address *
                      </label>
                      <input
                        required
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="w-full rounded-xl border border-[#e6e3f1] px-4 py-2.5 text-sm text-[#192335] outline-none focus:border-[#282673]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-1 block text-xs font-bold text-[#192335]">
                        Mobile / WhatsApp Number *
                      </label>
                      <input
                        required
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 98XXXXXXXX"
                        className="w-full rounded-xl border border-[#e6e3f1] px-4 py-2.5 text-sm text-[#192335] outline-none focus:border-[#282673]"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-bold text-[#192335]">
                        City &amp; State *
                      </label>
                      <input
                        required
                        type="text"
                        value={cityState}
                        onChange={(e) => setCityState(e.target.value)}
                        placeholder="e.g., Guwahati, Assam"
                        className="w-full rounded-xl border border-[#e6e3f1] px-4 py-2.5 text-sm text-[#192335] outline-none focus:border-[#282673]"
                      />
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-3 border-t border-[#f2f5f9] pt-4">
                    <a
                      href={siteConfig.tollFreeHref}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-[#282673] hover:underline"
                    >
                      <PhoneCall className="h-3.5 w-3.5" />
                      <span>Need help? {siteConfig.tollFreePhone}</span>
                    </a>

                    <button
                      type="submit"
                      className="inline-flex items-center gap-2 rounded-xl bg-[#dc3545] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#bb2d3b]"
                    >
                      <span>Continue</span>
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </form>
              )}

              {/* STEP 2 */}
              {step === 2 && (
                <form onSubmit={handleStep2Submit} className="space-y-5">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                    <div>
                      <label className="mb-1 block text-xs font-bold text-[#192335]">
                        Highest Qualification *
                      </label>
                      <select
                        value={qualification}
                        onChange={(e) => setQualification(e.target.value)}
                        className="w-full rounded-xl border border-[#e6e3f1] px-3 py-2.5 text-sm text-[#192335] outline-none focus:border-[#282673]"
                      >
                        <option>10+2 / Equivalent</option>
                        <option>Bachelor&apos;s Degree</option>
                        <option>Postgraduate</option>
                      </select>
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-bold text-[#192335]">
                        Passing Year *
                      </label>
                      <input
                        required
                        type="text"
                        value={passingYear}
                        onChange={(e) => setPassingYear(e.target.value)}
                        placeholder="2025"
                        className="w-full rounded-xl border border-[#e6e3f1] px-3 py-2.5 text-sm text-[#192335] outline-none focus:border-[#282673]"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-bold text-[#192335]">
                        Marks % / CGPA *
                      </label>
                      <input
                        required
                        type="text"
                        value={score}
                        onChange={(e) => setScore(e.target.value)}
                        placeholder="e.g., 68%"
                        className="w-full rounded-xl border border-[#e6e3f1] px-3 py-2.5 text-sm text-[#192335] outline-none focus:border-[#282673]"
                      />
                    </div>
                  </div>

                  {/* Fee Plan Selection */}
                  <div>
                    <label className="mb-2 block text-xs font-extrabold uppercase tracking-wider text-[#192335]">
                      Preferred Tuition Payment Plan
                    </label>
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      <button
                        type="button"
                        onClick={() => setPaymentPlan("semester")}
                        className={`rounded-xl border p-4 text-left transition ${
                          paymentPlan === "semester"
                            ? "border-[#282673] bg-[#eeeeff]"
                            : "border-[#e6e3f1] bg-white"
                        }`}
                      >
                        <div className="text-sm font-extrabold text-[#192335]">
                          Semester-Wise Installments
                        </div>
                        <div className="mt-1 text-xs text-[#6b7385]">
                          Pay per semester ({activeProgramme.feeSummary.perSemester})
                        </div>
                      </button>
                      <button
                        type="button"
                        onClick={() => setPaymentPlan("onetime")}
                        className={`rounded-xl border p-4 text-left transition ${
                          paymentPlan === "onetime"
                            ? "border-[#282673] bg-[#fff8dc]"
                            : "border-[#e6e3f1] bg-white"
                        }`}
                      >
                        <div className="text-sm font-extrabold text-[#192335]">
                          One-Time Lump-Sum Payment
                        </div>
                        <div className="mt-1 text-xs text-[#6b7385]">
                          {activeProgramme.feeSummary.oneTimeOffer ??
                            "Eligible for early-bird / merit concession"}
                        </div>
                      </button>
                    </div>
                  </div>

                  <label className="flex items-start gap-2.5 text-xs text-[#6b7385]">
                    <input
                      type="checkbox"
                      required
                      defaultChecked
                      className="mt-0.5 h-4 w-4 accent-[#282673]"
                    />
                    <span>
                      I authorize {siteConfig.brandName} ({siteConfig.universityFullName})
                      to contact me via call, SMS, WhatsApp, and email regarding
                      admissions.
                    </span>
                  </label>

                  <div className="flex items-center justify-between gap-3 border-t border-[#f2f5f9] pt-4">
                    <button
                      type="button"
                      onClick={() => setStep(1)}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-[#e6e3f1] px-4 py-2.5 text-xs font-bold text-[#192335] hover:bg-[#f5f7fa]"
                    >
                      <ArrowLeft className="h-4 w-4" />
                      <span>Back</span>
                    </button>

                    <button
                      type="submit"
                      className="inline-flex items-center gap-2 rounded-xl bg-[#dc3545] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#bb2d3b]"
                    >
                      <span>Submit Application</span>
                      <ShieldCheck className="h-4 w-4" />
                    </button>
                  </div>
                </form>
              )}

              {/* STEP 3: CONFIRMATION */}
              {step === 3 && (
                <div className="space-y-5 text-center">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-xl bg-[#eafaf1] text-[#3eb75e]">
                    <CheckCircle2 className="h-8 w-8" />
                  </div>
                  <div>
                    <span className="inline-block rounded-md bg-[#fcca0a] px-3 py-1 text-xs font-extrabold text-[#000000]">
                      Ref ID: {referenceId}
                    </span>
                    <h3 className="mt-3 text-2xl font-extrabold text-[#192335]">
                      Application Registered!
                    </h3>
                    <p className="mt-2 text-sm text-[#6b7385]">
                      Thank you, <strong className="text-[#192335]">{fullName}</strong>.
                      Your enquiry for{" "}
                      <strong className="text-[#282673]">
                        {activeProgramme.shortTitle}
                      </strong>{" "}
                      ({paymentPlan === "onetime" ? "One-Time Plan" : "Semester Plan"})
                      has been recorded.
                    </p>
                  </div>

                  <div className="rounded-xl border border-[#e6e3f1] bg-[#f5f7fa] p-4 text-left text-xs text-[#273041]">
                    <div className="font-extrabold text-[#192335]">Next Steps:</div>
                    <ul className="mt-2 space-y-1.5">
                      <li>• An admissions counsellor will contact you on {phone}.</li>
                      <li>• Keep your academic mark sheets and Govt ID ready.</li>
                      <li>
                        • Application Fee: {activeProgramme.feeSummary.applicationFee}{" "}
                        (payable after verification).
                      </li>
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={closeApplyModal}
                    className="w-full rounded-xl bg-[#282673] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#192335]"
                  >
                    Done
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </ApplyModalContext.Provider>
  );
}
