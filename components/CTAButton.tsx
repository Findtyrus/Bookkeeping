import Link from "next/link";

interface CTAButtonProps {
  href?: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary";
  className?: string;
  "aria-label"?: string;
}

export function CTAButton({
  href = "https://calendly.com/tyrus-burton7/30min",
  children,
  variant = "primary",
  className = "",
  "aria-label": ariaLabel = "Book a free consultation",
}: CTAButtonProps) {
  const base =
    "inline-flex items-center justify-center rounded-xl px-5 py-2.5 text-sm font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-primary-600 focus:ring-offset-2";
  const styles =
    variant === "primary"
      ? "bg-primary-600 text-white shadow-soft hover:bg-primary-700"
      : "border border-stone-300 bg-white text-stone-900 hover:bg-stone-50";

  return (
    <Link
      href={href}
      className={`${base} ${styles} ${className}`}
      aria-label={ariaLabel}
    >
      {children}
    </Link>
  );
}
