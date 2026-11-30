import { useState } from "react";
import { writeStored } from "./storage.js";

// Light / dark mode.
// - GroundWork starts in DARK mode for everyone (team decision, Nov 30).
//   A small script in index.html sets it before React loads, so there's
//   no flash of the wrong colors.
// - The header toggle switches modes. The choice is saved in this browser
//   (localStorage, key "slumber-squad:theme"), so someone who picks light
//   mode gets light mode on their next visit too.
// index.css has the dark colors, under :root[data-theme="dark"].

const KEY = "theme";

function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
}

export function useTheme() {
  const [theme, setTheme] = useState(
    () => document.documentElement.dataset.theme ?? "dark"
  );

  function toggleTheme() {
    const next = theme === "dark" ? "light" : "dark";
    applyTheme(next);
    writeStored(KEY, next);
    setTheme(next);
  }

  return [theme, toggleTheme];
}
