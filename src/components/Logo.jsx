// The GroundWork logo, used in the header: the "building blocks" mark
// (option B, picked by the team on Nov 30) and the GroundWork wordmark.
// Everything about the logo lives in this one file (plus the block colors
// in index.css), so a future logo change is a one-file swap.
//
// The blocks are decorative (aria-hidden), so screen readers read the
// name once: "GroundWork".
//
// Colors: "Ground" uses the ink color and "Work" the brand purple, so both
// switch with light/dark mode. The block colors are CSS variables
// (--logo-1 to --logo-4 in index.css) with lighter versions in dark mode,
// so the top blocks don't disappear on the dark header.

function BlocksMark({ className = "" }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 40 40" className={className}>
      <rect x="3" y="25" width="11" height="11" rx="3.5" fill="var(--logo-1)" />
      <rect
        x="14.5"
        y="25"
        width="11"
        height="11"
        rx="3.5"
        fill="var(--logo-2)"
      />
      <rect
        x="26"
        y="25"
        width="11"
        height="11"
        rx="3.5"
        fill="var(--logo-3)"
      />
      <rect
        x="9"
        y="13.5"
        width="11"
        height="11"
        rx="3.5"
        fill="var(--logo-2)"
      />
      <rect
        x="20.5"
        y="13.5"
        width="11"
        height="11"
        rx="3.5"
        fill="var(--logo-3)"
      />
      <rect
        x="14.5"
        y="2"
        width="11"
        height="11"
        rx="3.5"
        fill="var(--logo-4)"
      />
    </svg>
  );
}

function Logo() {
  return (
    <span className="flex items-center gap-2">
      <BlocksMark className="h-7 w-7 shrink-0" />
      <span className="text-xl leading-7 font-bold tracking-[-0.02em] text-ink">
        Ground<span className="text-brand">Work</span>
      </span>
    </span>
  );
}

export default Logo;
