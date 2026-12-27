/**
 * cn — simple className merger.
 * Filters falsy values and joins with spaces.
 * No external dependency required; avoids adding clsx/tailwind-merge for now.
 */
export function cn(...classes: (string | undefined | null | false)[]): string {
  return classes.filter(Boolean).join(" ");
}

