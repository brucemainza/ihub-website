interface ArrowIconProps {
  /** `right` points along the text; `up-right` marks an outside link; `up` returns to the top. */
  direction?: 'right' | 'left' | 'up-right' | 'up' | 'down';
  size?: number;
  className?: string;
}

const ROTATION = { right: 0, left: 180, 'up-right': -45, up: -90, down: 90 } as const;

/** A thin arrow, drawn inline so it costs no request. */
export default function ArrowIcon({ direction = 'right', size = 14, className }: ArrowIconProps) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
    >
      {/* Rotated inside the drawing, so CSS can still turn the icon itself (menus, toggles). */}
      <path
        d="M2 8h11M9 4l4 4-4 4"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="square"
        transform={`rotate(${ROTATION[direction]} 8 8)`}
      />
    </svg>
  );
}
