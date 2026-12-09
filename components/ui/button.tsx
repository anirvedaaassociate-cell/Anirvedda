import Link from "next/link";
import type { ButtonHTMLAttributes, AnchorHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "outline" | "text";

const baseStyles =
  "inline-flex items-center justify-center gap-2 rounded-sm px-7 py-3 text-sm font-medium tracking-wide uppercase transition-colors duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-gold)] disabled:cursor-not-allowed disabled:opacity-60";

const variantStyles: Record<Variant, { normal: string; inverse: string }> = {
  primary: {
    normal: "bg-primary text-white hover:bg-primary-dark",
    inverse: "bg-gold text-primary-dark hover:bg-gold-light",
  },
  outline: {
    normal: "border border-primary text-primary hover:bg-primary hover:text-white",
    inverse: "border border-cream/70 text-cream hover:bg-white/10",
  },
  text: {
    normal: "text-primary underline-offset-4 hover:underline px-0 py-0",
    inverse: "text-cream underline-offset-4 hover:underline px-0 py-0",
  },
};

interface CommonProps {
  variant?: Variant;
  inverse?: boolean;
  className?: string;
  children: ReactNode;
}

type ButtonAsButton = CommonProps &
  ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined };

type ButtonAsLink = CommonProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & { href: string };

export type ButtonProps = ButtonAsButton | ButtonAsLink;

export function Button({ variant = "primary", inverse = false, className, children, ...props }: ButtonProps) {
  const classes = cn(baseStyles, inverse ? variantStyles[variant].inverse : variantStyles[variant].normal, className);

  if ("href" in props && props.href) {
    const { href, ...anchorProps } = props;
    return (
      <Link href={href} className={classes} {...anchorProps}>
        {children}
      </Link>
    );
  }

  const { ...buttonProps } = props as ButtonHTMLAttributes<HTMLButtonElement>;
  return (
    <button className={classes} {...buttonProps}>
      {children}
    </button>
  );
}
