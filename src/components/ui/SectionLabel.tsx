import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type SectionLabelProps = {
  children: ReactNode;
  className?: string;
  align?: "left" | "center";
};

/** Small champagne eyebrow with hairline dashes — the editorial section label. */
export function SectionLabel({ children, className, align = "left" }: SectionLabelProps) {
  return (
    <p
      className={cn(
        "flex items-center gap-2.5 text-[10.5px] font-semibold uppercase leading-none tracking-[0.22em] text-gold-light",
        align === "center" && "justify-center",
        className,
      )}
    >
      <span aria-hidden="true" className="h-px w-6 shrink-0 bg-gold/75" />
      <span>{children}</span>
      <span aria-hidden="true" className="h-px w-6 shrink-0 bg-gold/75" />
    </p>
  );
}
