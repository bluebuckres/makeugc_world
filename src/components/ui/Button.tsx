import Link from "next/link";
import { cn } from "@/lib/utils";

interface ButtonLinkProps {
  href: string;
  children: React.ReactNode;
  variant?: "solid" | "outline" | "light" | "text";
  size?: "regular" | "compact";
  className?: string;
}

export function ButtonLink({ href, children, variant = "solid", size = "regular", className }: ButtonLinkProps) {
  const styles = cn(
    "inline-flex items-center font-semibold transition-colors duration-150",
    size === "compact" ? "min-h-10 text-small" : "min-h-12",
    variant !== "text" && "justify-center rounded-full whitespace-nowrap",
    variant === "solid" && "bg-accent text-paper hover:bg-accent-dark",
    variant === "outline" && "border-2 border-current hover:border-ink hover:bg-ink hover:text-paper",
    variant === "light" && "bg-paper text-ink hover:bg-lilac",
    variant === "text" && "underline decoration-2 underline-offset-[6px] hover:decoration-accent",
    variant !== "text" && (size === "compact" ? "px-4" : "px-6"),
    className,
  );

  if (href.startsWith("/")) {
    return (
      <Link href={href} className={styles}>
        {children}
      </Link>
    );
  }

  const newTab = href.startsWith("http") ? { target: "_blank", rel: "noopener" } : {};
  return (
    <a href={href} className={styles} {...newTab}>
      {children}
    </a>
  );
}
