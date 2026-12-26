import { cn } from "@/lib/cn";

type BrandMarkProps = {
  className?: string;
};

/** Four-point editorial star — the brand symbol. Decorative by default. */
export function BrandMark({ className }: BrandMarkProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      focusable="false"
      className={cn("shrink-0", className)}
    >
      <path
        d="M12 .6c.72 6.6 4.5 10.68 11.4 11.4-6.9.72-10.68 4.8-11.4 11.4-.72-6.6-4.5-10.68-11.4-11.4C7.5 11.28 11.28 7.2 12 .6Z"
        fill="currentColor"
      />
    </svg>
  );
}
