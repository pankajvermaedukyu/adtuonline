import React from "react";
import { MessageCircle, Phone } from "lucide-react";
import { siteConfig } from "@/data/siteConfig";

export function FloatingActions() {
  return (
    <div className="fixed bottom-5 right-4 z-40 flex flex-col items-end gap-2.5 sm:bottom-8 sm:right-6">
      <a
        href={siteConfig.tollFreeHref}
        className="flex items-center gap-2 rounded-xl bg-[#282673] px-4 py-2.5 text-xs font-bold text-white shadow-lg transition hover:bg-[#192335]"
      >
        <Phone className="h-4 w-4 text-[#fcca0a]" />
        <span className="hidden sm:inline">Call Now</span>
      </a>

      <a
        href={`https://wa.me/${siteConfig.whatsappNumber}`}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat on WhatsApp"
        className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#25D366] text-white shadow-lg transition hover:opacity-90"
      >
        <MessageCircle className="h-6 w-6" />
      </a>
    </div>
  );
}
