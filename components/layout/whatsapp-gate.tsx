"use client";

import { usePathname } from "next/navigation";
import { WhatsAppButton } from "@/components/layout/whatsapp-button";

const EXCLUDED_PATHS = ["/terms-and-conditions", "/privacy-policy"];

export function WhatsAppGate() {
  const pathname = usePathname();
  if (EXCLUDED_PATHS.includes(pathname)) return null;
  return <WhatsAppButton />;
}
