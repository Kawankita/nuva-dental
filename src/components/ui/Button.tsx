import type { ButtonHTMLAttributes, ReactNode } from "react";

import { cn } from "@/lib/cn";

export type ButtonVariant =
  | "primary-lime"
  | "glass-pill"
  | "icon-lime"
  | "icon-soft";

export type ButtonSize = "sm" | "md" | "lg";

const base =
  "type-button inline-flex shrink-0 select-none items-center justify-center whitespace-nowrap transition-[background-color,border-color,color,box-shadow,transform,opacity] duration-200 ease-subtle focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-ink disabled:cursor-not-allowed";

const variants: Record<ButtonVariant, string> = {
  "primary-lime":
    "gap-2.5 rounded-full bg-lime text-ink enabled:hover:-translate-y-px enabled:hover:bg-lime-hover enabled:hover:shadow-lime enabled:active:translate-y-0 enabled:active:bg-lime-active focus-visible:outline-offset-[3px] disabled:bg-lime-disabled disabled:text-muted disabled:opacity-70",
  "glass-pill":
    "gap-2 rounded-full border border-[color:var(--color-glass-pill-border)] bg-[color:var(--color-glass-pill-bg)] px-4 text-ink backdrop-blur-[10px] enabled:hover:border-[color:var(--color-glass-pill-border-hover)] enabled:hover:bg-[color:var(--color-glass-pill-bg-hover)] focus-visible:outline-offset-2 disabled:border-[color:var(--color-glass-pill-disabled-border)] disabled:bg-[color:var(--color-glass-pill-disabled-bg)] disabled:text-[color:var(--color-glass-pill-disabled-text)]",
  "icon-lime":
    "rounded-full bg-lime text-ink enabled:hover:scale-[1.06] enabled:hover:bg-lime-hover enabled:active:scale-95 focus-visible:outline-offset-2 disabled:bg-chip disabled:text-icon-disabled disabled:opacity-100",
  "icon-soft":
    "rounded-full bg-paper/85 text-ink backdrop-blur-md enabled:hover:scale-[1.05] enabled:hover:bg-paper enabled:active:scale-95 focus-visible:outline-offset-2 disabled:bg-chip disabled:text-icon-disabled",
};

const sizes: Record<ButtonSize, string> = {
  sm: "h-10 px-5 text-[13px]",
  md: "h-12 px-6",
  lg: "h-[52px] px-7",
};

const iconSizes: Record<ButtonSize, string> = {
  sm: "h-9 w-9",
  md: "h-10 w-10",
  lg: "h-11 w-11",
};

export function buttonClassName({
  variant = "primary-lime",
  size = "md",
  fullWidth = false,
  className,
}: {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  className?: string;
} = {}): string {
  const isIcon = variant === "icon-lime" || variant === "icon-soft";

  return cn(
    base,
    variants[variant],
    isIcon ? iconSizes[size] : sizes[size],
    fullWidth && "w-full",
    className,
  );
}

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  icon?: ReactNode;
  iconPosition?: "left" | "right";
  fullWidth?: boolean;
}

export function Button({
  variant = "primary-lime",
  size = "md",
  icon,
  iconPosition = "right",
  fullWidth = false,
  className,
  children,
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={buttonClassName({ variant, size, fullWidth, className })}
      {...props}
    >
      {icon && iconPosition === "left" ? (
        <span className="inline-flex shrink-0 items-center justify-center">
          {icon}
        </span>
      ) : null}
      {children}
      {icon && iconPosition === "right" ? (
        <span className="inline-flex shrink-0 items-center justify-center">
          {icon}
        </span>
      ) : null}
    </button>
  );
}
