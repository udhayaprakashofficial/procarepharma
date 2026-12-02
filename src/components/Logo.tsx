import Link from "next/link";

type LogoProps = {
  className?: string;
  compact?: boolean;
  light?: boolean;
};

export function Logo({ className = "", compact = false, light = false }: LogoProps) {
  return (
    <Link
      href="/"
      className={`flex shrink-0 flex-col leading-none ${className}`}
      aria-label="Procare Pharma and Specialities"
    >
      <span
        className={`font-extrabold tracking-tight ${
          light ? "text-white" : "text-ink"
        } ${compact ? "text-lg" : "text-[1.35rem] sm:text-2xl"}`}
      >
        PROCARE
      </span>
      <span
        className={`mt-1 font-semibold uppercase tracking-[0.12em] ${
          light ? "text-white/85" : "text-brand-deep"
        } ${compact ? "text-[7px]" : "text-[8px] sm:text-[9px]"}`}
      >
        Pharma and Specialities
      </span>
    </Link>
  );
}
