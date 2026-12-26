import type { ReactNode } from "react";

import { cn } from "@/lib/cn";

type BadgeProps = {
  children: ReactNode;
  className?: string;
};

/** Section eyebrow chip — #666666 text on #E4E4E4 for AA contrast. */
export function Badge({ children, className }: BadgeProps) {
  return (
    <span
      className={cn(
        "type-badge inline-flex items-center justify-center rounded-full bg-chip px-3 py-1.5 text-body",
        className,
      )}
    >
      {children}
    </span>
  );
}
