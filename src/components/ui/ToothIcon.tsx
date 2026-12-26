type ToothIconProps = {
  className?: string;
};

/** Custom tooth mark — no external logo or third-party brand asset. */
export function ToothIcon({ className }: ToothIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      <path d="M12 5.35C10.72 4.12 8.95 3.52 7.2 3.9 4.55 4.5 3 6.86 3 9.62c0 2.58.9 4.42 1.58 6.62.5 1.62.68 3.98 2.03 4.42 1.28.42 1.9-1.24 2.4-2.9.5-1.7.95-3.28 2.99-3.28s2.49 1.58 2.99 3.28c.5 1.66 1.12 3.32 2.4 2.9 1.35-.44 1.53-2.8 2.03-4.42C20.1 14.04 21 12.2 21 9.62c0-2.76-1.55-5.12-4.2-5.72-1.75-.38-3.52.22-4.8 1.45Z" />
    </svg>
  );
}
