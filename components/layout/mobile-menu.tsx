"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAV_LINKS } from "@/lib/constants";
import { GetQuoteButton } from "@/components/quote/get-quote-button";
import { cn } from "@/lib/utils";

export function MobileMenu({ isOpen, onNavigate }: { isOpen: boolean; onNavigate: () => void }) {
  const pathname = usePathname();

  return (
    <div
      className={cn(
        "grid overflow-hidden border-t border-light-sage bg-ivory transition-[grid-template-rows] duration-300 ease-out lg:hidden",
        isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
      )}
    >
      <nav className="min-h-0" aria-label="Mobile">
        <ul className="flex flex-col gap-1 px-6 py-6">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                onClick={onNavigate}
                className={cn(
                  "block rounded-sm px-2 py-3 text-base font-medium uppercase tracking-wide text-primary-dark",
                  pathname === link.href && "text-gold"
                )}
              >
                {link.label}
              </Link>
            </li>
          ))}
          <li className="mt-3">
            <GetQuoteButton className="w-full" />
          </li>
        </ul>
      </nav>
    </div>
  );
}
