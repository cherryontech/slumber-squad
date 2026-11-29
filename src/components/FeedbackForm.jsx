import { useRef, useState } from "react";

// "Was this tutorial helpful?" on the Tutorial finished page.
//
// Answers go to Netlify Forms (free, no backend): they show up in the
// Netlify dashboard under Forms > tutorial-feedback, and Netlify can email
// them to the team. Two things make that work:
// - index.html has a hidden copy of this form, so Netlify knows the
//   fields when it builds the site (it can't see forms React draws).
// - Form detection must be turned on once in Netlify:
//   Site configuration > Forms > Enable form detection.
//
// No names or emails are collected. "bot-field" is a honeypot: hidden
// from people, but spam bots fill it in, and Netlify drops those.
//
// Accessibility:
// - Yes / No are real radio buttons in a <fieldset> with a <legend>, so
//   NVDA reads "Was this tutorial helpful? grouping, Yes, radio button,
//   1 of 2". Arrow keys move between them. They're styled as pills.
// - The comment box has a visible label and a hint linked with
//   aria-describedby.
// - If you press Send without picking Yes or No, the message appears
//   next to the question and focus moves to "Yes".
// - After sending, the form is replaced by a thank-you message and focus
//   moves to it, so screen readers announce it. If sending fails, an
//   alert says so and the form stays filled in so you can try again.

const FORM_NAME = "tutorial-feedback";

function encode(data) {
  return new URLSearchParams(data).toString();
}

const choiceClass =
  "cursor-pointer rounded-full border border-brand bg-white px-6 py-2 text-base leading-[22px] font-semibold text-brand hover:bg-brand-soft has-[:checked]:bg-brand has-[:checked]:text-white has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-brand";

function FeedbackForm({ tutorialName }) {
  const [helpful, setHelpful] = useState("");
  const [comment, setComment] = useState("");
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error
  const [missing, setMissing] = useState(false);
  const thanksRef = useRef(null);
  const yesRef = useRef(null);

  async function handleSubmit(event) {
    event.preventDefault();
    if (!helpful) {
      setMissing(true);
      yesRef.current?.focus();
      return;
    }
    setStatus("sending");
    try {
      const response = await fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: encode({
          "form-name": FORM_NAME,
          tutorial: tutorialName,
          helpful,
          comment,
          "bot-field": event.target.elements["bot-field"].value,
        }),
      });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      setStatus("sent");
      // Wait for the thank-you message to be drawn, then focus it
      requestAnimationFrame(() => thanksRef.current?.focus());
    } catch {
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div
        ref={thanksRef}
        tabIndex={-1}
        className="rounded-2xl bg-brand-soft p-6 text-center focus:outline-none"
      >
        <h2 className="text-xl leading-7 font-semibold">
          Thanks for your feedback!
        </h2>
        <p className="mt-2 text-base leading-[22px]">
          It helps us decide what to build and improve next.
        </p>
      </div>
    );
  }

  return (
    <form
      name={FORM_NAME}
      onSubmit={handleSubmit}
      noValidate
      className="flex flex-col gap-5 rounded-2xl border border-card-line bg-brand-faint p-6 text-left"
    >
      <fieldset aria-describedby={missing ? "helpful-error" : undefined}>
        <legend className="text-xl leading-7 font-semibold">
          Was this tutorial helpful?
        </legend>
        <div className="mt-3 flex flex-wrap gap-3">
          {["Yes", "No"].map((choice) => (
            <label key={choice} className={choiceClass}>
              <input
                ref={choice === "Yes" ? yesRef : undefined}
                type="radio"
                name="helpful"
                value={choice}
                checked={helpful === choice}
                onChange={() => {
                  setHelpful(choice);
                  setMissing(false);
                }}
                className="sr-only"
              />
              {choice}
            </label>
          ))}
        </div>
        {missing && (
          <p
            id="helpful-error"
            className="mt-2 text-base leading-[22px] font-semibold text-danger"
          >
            Please choose Yes or No.
          </p>
        )}
      </fieldset>

      <div className="flex flex-col gap-2">
        <label
          htmlFor="feedback-comment"
          className="text-base leading-[22px] font-semibold"
        >
          Anything we could do better? (optional)
        </label>
        <p
          id="feedback-hint"
          className="text-base leading-[22px] text-ink-muted"
        >
          Please don’t include names, passwords, or anything confidential.
        </p>
        <textarea
          id="feedback-comment"
          name="comment"
          rows={3}
          maxLength={1000}
          value={comment}
          onChange={(event) => setComment(event.target.value)}
          aria-describedby="feedback-hint"
          className="rounded-xl border border-ink bg-white p-3 text-base leading-[22px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
        />
      </div>

      {/* Honeypot: hidden from people and screen readers, catches bots */}
      <p className="hidden" aria-hidden="true">
        <label>
          Don’t fill this out: <input name="bot-field" tabIndex={-1} />
        </label>
      </p>

      {status === "error" && (
        <p
          role="alert"
          className="text-base leading-[22px] font-semibold text-danger"
        >
          Sorry, your feedback didn’t send. Please try again.
        </p>
      )}

      <button
        type="submit"
        disabled={status === "sending"}
        className="self-start rounded-full bg-brand px-6 py-2 text-base leading-[22px] font-semibold text-white hover:bg-brand-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand disabled:opacity-60"
      >
        {status === "sending" ? "Sending…" : "Send feedback"}
      </button>
    </form>
  );
}

export default FeedbackForm;
