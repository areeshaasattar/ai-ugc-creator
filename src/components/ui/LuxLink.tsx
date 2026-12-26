import type { ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/cn";

type LuxLinkProps = {
  href: string;
  children: ReactNode;
  variant?: "gold" | "outline";
  size?: "sm" | "md" | "lg";
  /** "arrow" renders the animated arrow, a node renders a custom icon, "none" hides it. */
  icon?: "arrow" | "none" | ReactNode;
  className?: string;
  onClick?: () => void;
  /** External links open in a new tab with rel="noopener noreferrer". */
  external?: boolean;
  ariaLabel?: string;
};

const BASE =
  "group inline-flex items-center justify-center gap-2.5 rounded-full font-sans font-semibold tracking-[0.01em] transition-[transform,box-shadow,background-color,border-color,color,filter] duration-500 ease-lux active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-light focus-visible:ring-offset-2 focus-visible:ring-offset-ink";

const VARIANTS = {
  gold: "bg-[linear-gradient(135deg,#F1D7B7_0%,#E4C39D_48%,#D3AE84_100%)] text-[#17110c] shadow-[0_14px_32px_-18px_rgba(0,0,0,0.85)] hover:-translate-y-0.5 hover:shadow-[0_18px_36px_-16px_rgba(0,0,0,0.9)] hover:brightness-[1.04]",
  outline:
    "border border-gold/45 bg-ink/10 text-cream backdrop-blur-sm hover:-translate-y-0.5 hover:border-gold/80 hover:bg-gold/[0.08] hover:text-gold-light",
} as const;

const SIZES = {
  sm: "h-10 px-4 text-xs",
  md: "h-11 px-5 text-[13px]",
  lg: "h-[46px] px-6 text-[13px] sm:h-[50px] sm:px-7 sm:text-[14px] xl:h-[54px] xl:px-8 xl:text-[15px]",
} as const;

/** Primary / secondary pill CTA used across the site. */
export function LuxLink({
  href,
  children,
  variant = "gold",
  size = "md",
  icon = "arrow",
  className,
  onClick,
  external = false,
  ariaLabel,
}: LuxLinkProps) {
  const trailing =
    icon === "none" ? null : (
      <span
        aria-hidden="true"
        className="inline-flex shrink-0 items-center justify-center transition-transform duration-500 ease-lux group-hover:translate-x-1"
      >
        {icon === "arrow" ? <ArrowRight className="h-4 w-4" strokeWidth={2} /> : icon}
      </span>
    );

  return (
    <a
      href={href}
      onClick={onClick}
      aria-label={ariaLabel}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={cn(BASE, VARIANTS[variant], SIZES[size], className)}
    >
      <span>{children}</span>
      {trailing}
    </a>
  );
}
