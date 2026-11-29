import { useTheme } from "../lib/theme.js";

// Light / dark mode button in the header (lib/theme.js does the work).
//
// Accessibility:
// - It's a toggle button: its name stays "Dark mode" and aria-pressed says
//   whether it's on, so NVDA reads "Dark mode, toggle button, pressed" /
//   "not pressed". (Changing the name AND the state would be confusing:
//   "Light mode, not pressed" could mean either.)
// - Icon-only on screen to save room next to the logo; the name is
//   visually hidden text, and a tooltip shows it on hover.
// - 40×40px, the same height as "Explore Work Areas" (WCAG asks for at
//   least 24px).
// - The icon shows what you'll switch TO: a moon in light mode, a sun in
//   dark mode.

function MoonIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="h-5 w-5 fill-none stroke-current stroke-2"
    >
      <path
        d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function SunIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="h-5 w-5 fill-none stroke-current stroke-2"
    >
      <circle cx="12" cy="12" r="4" />
      <path
        d="M12 2v2m0 16v2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M2 12h2m16 0h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

function ThemeToggle() {
  const [theme, toggleTheme] = useTheme();
  const isDark = theme === "dark";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-pressed={isDark}
      title={isDark ? "Switch to light mode" : "Switch to dark mode"}
      className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-brand text-brand hover:bg-brand-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
    >
      {isDark ? <SunIcon /> : <MoonIcon />}
      <span className="sr-only">Dark mode</span>
    </button>
  );
}

export default ThemeToggle;
