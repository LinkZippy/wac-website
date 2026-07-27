type ClassValue = string | number | null | undefined | false;

/**
 * Minimal `cn` helper. Kept dependency-free on purpose — the project doesn't
 * pull in clsx/tailwind-merge, and no call site here relies on conflict
 * resolution between competing Tailwind utilities.
 */
export function cn(...inputs: ClassValue[]): string {
  return inputs.filter(Boolean).join(" ");
}
