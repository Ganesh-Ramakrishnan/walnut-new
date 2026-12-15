import Link from "next/link";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

export const SIGNUP_URL = "https://app.walnutai.ai/signup";

/** Small orange uppercase label above section headings. */
export function Eyebrow({
  children,
  className,
  dot = false,
}: {
  children: React.ReactNode;
  className?: string;
  dot?: boolean;
}) {
  return (
    <p
      className={cn(
        "inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-brand-ink",
        className,
      )}
    >
      {dot && <span className="h-1.5 w-1.5 rounded-full bg-brand" />}
      {children}
    </p>
  );
}

/** Large, tight, heavy heading used for H1/H2 across the designs. */
export function Heading({
  as: Tag = "h2",
  children,
  className,
}: {
  as?: "h1" | "h2" | "h3";
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <Tag
      className={cn(
        "font-extrabold tracking-[-0.035em] text-ink text-balance",
        Tag === "h1"
          ? "text-[40px] leading-[1.05] sm:text-[56px]"
          : "text-[30px] leading-[1.12] sm:text-[40px]",
        className,
      )}
    >
      {children}
    </Tag>
  );
}

type BtnProps = {
  href: string;
  children: React.ReactNode;
  className?: string;
  size?: "md" | "lg";
};

const sizes = {
  md: "px-4 py-2.5 text-[14px]",
  lg: "px-5 py-3 text-[15px]",
};

/** Solid orange call-to-action. */
export function PrimaryButton({ href, children, className, size = "md" }: BtnProps) {
  return (
    <Link
      href={href}
      className={cn(
        "inline-flex items-center justify-center gap-1.5 rounded-lg bg-brand font-semibold text-white shadow-[0_1px_2px_rgba(16,24,40,0.08)] transition-colors hover:bg-brand-hover",
        sizes[size],
        className,
      )}
    >
      {children}
    </Link>
  );
}

/** White button with hairline border. */
export function SecondaryButton({ href, children, className, size = "md" }: BtnProps) {
  return (
    <Link
      href={href}
      className={cn(
        "inline-flex items-center justify-center gap-1.5 rounded-lg border border-line bg-surface font-semibold text-ink shadow-[0_1px_2px_rgba(16,24,40,0.05)] transition-colors hover:bg-canvas",
        sizes[size],
        className,
      )}
    >
      {children}
    </Link>
  );
}

/** Orange-tinted round check used in benefit lists. */
export function CheckDot({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-full bg-brand-soft text-brand",
        className,
      )}
    >
      <Check className="h-3 w-3" strokeWidth={3} />
    </span>
  );
}

/** Small pill status badge (Built / Outdated / Missing / Synced …). */
export function StatusPill({
  tone,
  children,
  className,
}: {
  tone: "green" | "amber" | "red" | "orange";
  children: React.ReactNode;
  className?: string;
}) {
  const tones = {
    green: "bg-[#ECFDF3] dark:bg-[#12B76A]/15 text-[#067647] dark:text-[#47CD89]",
    amber: "bg-[#FEF0C7] dark:bg-[#F79009]/15 text-brand-ink",
    red: "bg-[#FEE4E2] dark:bg-[#F04438]/15 text-[#B42318] dark:text-[#FDA29B]",
    orange: "bg-brand-soft text-brand-ink",
  };
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2 py-0.5 text-[11px] font-semibold",
        tones[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}

/** Warm radial glow behind hero sections. */
export function HeroGlow() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[520px] bg-[radial-gradient(60%_60%_at_50%_0%,#FFF1E5_0%,rgba(255,241,229,0)_100%)] dark:bg-[radial-gradient(60%_60%_at_50%_0%,rgba(255,105,15,0.14)_0%,rgba(255,105,15,0)_100%)]"
    />
  );
}
