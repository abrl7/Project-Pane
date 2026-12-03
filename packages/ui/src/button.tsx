import type { ButtonHTMLAttributes } from "react";

type Variant = "primary" | "secondary";
type Size = "md" | "lg";

const base =
  "inline-flex items-center justify-center gap-2 rounded-lg font-semibold transition-colors " +
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600 " +
  "disabled:pointer-events-none disabled:opacity-50";

const variants: Record<Variant, string> = {
  primary: "bg-brand-600 text-white hover:bg-brand-700",
  secondary: "bg-white text-brand-900 ring-1 ring-brand-100 ring-inset hover:bg-brand-50",
};

const sizes: Record<Size, string> = {
  md: "h-10 px-4 text-sm",
  lg: "h-12 px-6 text-base",
};

export type ButtonStyleOptions = { variant?: Variant; size?: Size; className?: string };

/**
 * Class names for anything that should LOOK like a button.
 * Use it on <a>/<Link> for navigation ("Get a quote" → /quote): links go somewhere,
 * buttons do something. Screen readers announce them differently (WCAG 4.1.2).
 */
export function buttonStyles({
  variant = "primary",
  size = "md",
  className,
}: ButtonStyleOptions = {}) {
  return [base, variants[variant], sizes[size], className].filter(Boolean).join(" ");
}

export type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> &
  Omit<ButtonStyleOptions, "className">;

/** A real <button> for actions (submit a form, open a dialog). */
export function Button({ variant, size, className, type = "button", ...props }: ButtonProps) {
  // `type="button"` by default: a bare <button> inside a <form> submits it, which surprises people.
  return <button type={type} className={buttonStyles({ variant, size, className })} {...props} />;
}
