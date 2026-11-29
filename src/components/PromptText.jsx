// Shows a prompt with its [fill-in] parts highlighted.
//
// "Act as a UX researcher. My goal: [what I want to learn]."
//
// On screen: each [part] gets a soft purple highlight, so it's easy to spot
// what to replace (helps everyone, especially people skimming or with
// cognitive or low-vision needs). Color isn't the only cue: the brackets
// stay visible too.
//
// Screen readers: NVDA would otherwise read "left bracket what I want to
// learn right bracket". The brackets are hidden from it, and it hears
// "fill in: what I want to learn" instead.
//
// Copying still copies the original text, brackets and all (CopyButton
// gets the raw string), so it pastes into ChatGPT or Claude unchanged.

function PromptText({ text }) {
  const parts = text.split(/(\[[^\]]+\])/);

  return parts.map((part, index) => {
    const match = part.match(/^\[([^\]]+)\]$/);
    if (!match) return part;
    return (
      <span
        key={index}
        className="rounded bg-brand-soft px-1 font-semibold text-brand-deep [box-decoration-break:clone]"
      >
        <span aria-hidden="true">[</span>
        <span className="sr-only">fill in: </span>
        {match[1]}
        <span aria-hidden="true">]</span>
      </span>
    );
  });
}

export default PromptText;
