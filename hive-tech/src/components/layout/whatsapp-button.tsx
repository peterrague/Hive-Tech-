import { MessageCircle } from "lucide-react";

import { siteConfig, whatsappUrl } from "@/lib/site";

export function WhatsAppButton() {
  return (
    <a
      href={whatsappUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Chat on WhatsApp with Hive Tech — ${siteConfig.whatsappDisplay}`}
      className="group fixed bottom-5 right-5 z-40 inline-flex h-14 items-center gap-2 rounded-full bg-[#0B7A37] pl-4 pr-5 text-sm font-bold text-white shadow-[0_8px_28px_-8px_rgba(8,22,43,0.55)] transition-transform hover:-translate-y-0.5 hover:bg-[#09662F] focus-visible:outline-white sm:bottom-6 sm:right-6"
    >
      <MessageCircle className="size-6" aria-hidden="true" />
      <span className="hidden sm:inline">Chat on WhatsApp</span>
    </a>
  );
}
