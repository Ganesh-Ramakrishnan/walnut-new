import Link from "next/link";
import { cn } from "@/lib/utils";

/** Filled orange brain mark used across the WalnutAI designs. */
export function BrainMark({
  className,
  color = "#FF690F",
}: {
  className?: string;
  color?: string;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={cn("h-6 w-6", className)}
      aria-hidden="true"
    >
      {/* left hemisphere */}
      <path
        d="M11.2 3.2a3.1 3.1 0 0 0-3.3.9 3.3 3.3 0 0 0-3.6 3.3 3.5 3.5 0 0 0-1.6 3 3.4 3.4 0 0 0 1 2.5 3.5 3.5 0 0 0 .6 4.1 3.3 3.3 0 0 0 3 2.7 3.1 3.1 0 0 0 3.9 1.1Z"
        fill={color}
      />
      {/* right hemisphere */}
      <path
        d="M12.8 3.2a3.1 3.1 0 0 1 3.3.9 3.3 3.3 0 0 1 3.6 3.3 3.5 3.5 0 0 1 1.6 3 3.4 3.4 0 0 1-1 2.5 3.5 3.5 0 0 1-.6 4.1 3.3 3.3 0 0 1-3 2.7 3.1 3.1 0 0 1-3.9 1.1Z"
        fill={color}
      />
      {/* circuit traces */}
      <g
        stroke="#fff"
        strokeWidth="1.1"
        strokeLinecap="round"
        fill="none"
      >
        <path d="M8.6 7.2v2.4l-1.6 1.2" />
        <path d="M9.4 13.2l-1.8 1.6v1.6" />
        <path d="M15.4 7.2v2.2l1.6 1.4" />
        <path d="M14.6 13l1.8 1.8v1.4" />
      </g>
      <g fill="#fff">
        <circle cx="8.6" cy="6.6" r=".9" />
        <circle cx="7.6" cy="16.9" r=".9" />
        <circle cx="15.4" cy="6.6" r=".9" />
        <circle cx="16.4" cy="16.7" r=".9" />
      </g>
    </svg>
  );
}

export function Logo({
  className,
  dark = false,
}: {
  className?: string;
  dark?: boolean;
}) {
  return (
    <Link
      href="/"
      aria-label="WalnutAI home"
      className={cn("inline-flex items-center gap-2", className)}
    >
      <BrainMark className="h-6 w-6" />
      <span
        className={cn(
          "text-[17px] font-extrabold tracking-[-0.02em]",
          dark ? "text-white" : "text-ink",
        )}
      >
        WalnutAI
      </span>
    </Link>
  );
}
