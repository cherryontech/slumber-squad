import { useEffect, useState } from "react";
import { readStored, writeStored } from "./storage.js";

// Light / dark mode.
// - The page starts in the right mode thanks to a small script in
//   index.html (it runs before React, so there's no flash).
// - Until someone uses the header toggle, the site follows the device
//   setting, and switches live if that setting changes (e.g. a phone that
//   goes dark at sunset).
// - Once they pick with the toggle, that choice is saved in this browser
//   (localStorage, key "slumber-squad:theme") and wins over the device.
// index.css has the dark colors, under :root[data-theme="dark"].

const KEY = "theme";
const systemQuery = window.matchMedia("(prefers-color-scheme: dark)");

function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
}

export function useTheme() {
  const [theme, setTheme] = useState(
    () => document.documentElement.dataset.theme ?? "light"
  );

  // Follow the device setting while there's no saved choice
  useEffect(() => {
    function onSystemChange(event) {
      if (readStored(KEY, null)) return;
      const next = event.matches ? "dark" : "light";
      applyTheme(next);
      setTheme(next);
    }
    systemQuery.addEventListener("change", onSystemChange);
    return () => systemQuery.removeEventListener("change", onSystemChange);
  }, []);

  function toggleTheme() {
    const next = theme === "dark" ? "light" : "dark";
    applyTheme(next);
    writeStored(KEY, next);
    setTheme(next);
  }

  return [theme, toggleTheme];
}
