import { useState } from "react";

// A tool's logo on the tutorial page ("Tools you can use").
// The logo images go in the public/ folder (e.g. public/logos/claude.svg);
// use each company's official logo file from their brand / press page.
// If the image is missing or fails to load, the logo spot is left out and
// the card shows just the name, so it never looks broken.
//
// alt="": the tool's name is written right next to the logo, so the image
// is decorative and screen readers skip it instead of saying "Claude" twice.
function ToolLogo({ src }) {
  const [failed, setFailed] = useState(!src);

  // No logo file yet: show nothing, the tool's name is right beside it
  if (failed) return null;

  return (
    <img
      src={src}
      alt=""
      width="40"
      height="40"
      onError={() => setFailed(true)}
      className="h-10 w-10 shrink-0 rounded-lg object-contain"
    />
  );
}

export default ToolLogo;
