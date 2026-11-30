import Link from "next/link";

type LogoProps = {
  className?: string;
  compact?: boolean;
};

export function Logo({ className = "", compact = false }: LogoProps) {
  return (
    <Link
      href="/"
      className={`flex items-center shrink-0 ${className}`}
      aria-label="Procare Pharma and Specialities"
    >
      <span className="flex flex-col leading-none">
        <span
          className={`font-bold tracking-tight text-[#1B4F9C] ${
            compact ? "text-lg" : "text-xl sm:text-2xl"
          }`}
        >
          PROCARE
        </span>
        <span
          className={`font-semibold tracking-wide text-[#C2185B] uppercase ${
            compact ? "text-[8px]" : "text-[9px] sm:text-[10px]"
          }`}
        >
          Pharma and Specialities
        </span>
      </span>
    </Link>
  );
}
