"use client";

import type { ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { useQuoteModal } from "@/components/quote/quote-modal-context";

interface Props {
  service?: string;
  variant?: "primary" | "outline" | "text";
  inverse?: boolean;
  className?: string;
  children?: ReactNode;
}

export function GetQuoteButton({ service, children, ...props }: Props) {
  const { open } = useQuoteModal();
  return (
    <Button type="button" onClick={() => open(service)} {...props}>
      {children ?? "Get a Quote"}
    </Button>
  );
}
