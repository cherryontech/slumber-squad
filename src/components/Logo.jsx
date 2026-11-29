// The GroundWork logo, used in the header. Everything about the logo lives
// in this one file, so a new logo from the team is a one-file swap.
//
// TODO (team): this is the plain wordmark from the Figma designs. Swap in
// the chosen logo option once the team picks one.
//
// Screen readers read the name once, "GroundWork". Any picture mark added
// here should be aria-hidden="true", since the name is already there.
function Logo() {
  return (
    <span className="text-xl leading-7 font-semibold text-brand">
      GroundWork
    </span>
  );
}

export default Logo;
