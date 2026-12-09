import Link from "next/link";
import { IconArrowUpRight } from "@tabler/icons-react";
import type { ReactNode } from "react";

type Variant = "primary" | "light" | "outline";

const styles: Record<Variant, string> = {
  primary:
    "bg-green text-white hover:bg-ink focus-visible:outline-ink",
  light: "bg-white text-ink hover:bg-mist",
  outline:
    "border border-line-strong bg-transparent text-ink hover:border-ink hover:bg-ink hover:text-white",
};

type ButtonProps = {
  href: string;
  children: ReactNode;
  variant?: Variant;
  className?: string;
  icon?: boolean;
  ariaLabel?: string;
};

export function Button({
  href,
  children,
  variant = "primary",
  className = "",
  icon = true,
  ariaLabel,
}: ButtonProps) {
  const cls = `group inline-flex items-center justify-center gap-2 rounded-pill px-5 py-3 text-[15px] font-medium leading-none transition-colors duration-300 sm:text-base ${styles[variant]} ${className}`;

  const content = (
    <>
      <span>{children}</span>
      {icon ? (
        <IconArrowUpRight
          aria-hidden="true"
          className="size-5 shrink-0 transition-transform duration-300 group-hover:rotate-45"
          stroke={1.8}
        />
      ) : null}
    </>
  );

  if (href.startsWith("/") && !href.startsWith("//")) {
    return (
      <Link href={href} className={cls} aria-label={ariaLabel}>
        {content}
      </Link>
    );
  }

  return (
    <a
      href={href}
      className={cls}
      aria-label={ariaLabel}
      target={href.startsWith("http") ? "_blank" : undefined}
      rel={href.startsWith("http") ? "noreferrer" : undefined}
    >
      {content}
    </a>
  );
}
