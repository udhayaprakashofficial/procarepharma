import Image from "next/image";
import Link from "next/link";

type LogoProps = {
  className?: string;
  compact?: boolean;
  light?: boolean;
};

const LOGO_SRC = "/images/procare-logo.jpg";

export function Logo({ className = "", compact = false, light = false }: LogoProps) {
  const w = compact ? 172 : 196;
  const h = compact ? 40 : 44;

  return (
    <Link
      href="/"
      className={`inline-flex shrink-0 items-center ${className}`}
      aria-label="Procare Pharma and Specialities — Home"
    >
      <span
        className={
          light
            ? "inline-flex items-center rounded-xl bg-white px-3 py-2 shadow-[0_4px_14px_rgba(0,0,0,0.12)]"
            : "inline-flex items-center"
        }
      >
        <Image
          src={LOGO_SRC}
          alt=""
          width={w}
          height={h}
          className="block h-9 w-auto max-w-[196px] object-contain object-left sm:h-10"
          priority
        />
      </span>
    </Link>
  );
}