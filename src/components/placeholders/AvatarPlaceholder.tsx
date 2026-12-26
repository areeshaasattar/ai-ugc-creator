import { cn } from "@/lib/cn";

type AvatarPlaceholderProps = {
  monogram: string;
  className?: string;
};

/** Circular monogram shown until /images/creator-avatar.webp is supplied. */
export function AvatarPlaceholder({ monogram, className }: AvatarPlaceholderProps) {
  return (
    <span
      aria-hidden="true"
      data-placeholder="creator-avatar.webp"
      className={cn(
        "relative flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-full border border-gold/45 bg-[radial-gradient(circle_at_30%_25%,#F3D5B1_0%,#C9A477_38%,#6B4C31_78%,#2A1D13_100%)]",
        className,
      )}
    >
      <span className="absolute inset-0 bg-[linear-gradient(140deg,rgba(255,255,255,0.35)_0%,transparent_45%)]" />
      <span className="relative font-serif text-[15px] font-semibold italic tracking-tight text-[#22160D]">{monogram}</span>
    </span>
  );
}
