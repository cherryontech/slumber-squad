// "About <area>" on each work area page: what the field is, which skills
// carry over to other work, and related careers. Content lives in
// data/areaDetails.js.
//
// Accessibility: one <h2> ("About UX/UI") with an <h3> per part, so NVDA
// users can jump between "What it is", "Where these skills carry over"
// and "Adjacent careers" with the H key. The skill and career lists are
// real lists; the bold lead-ins are part of each item's text.
function AreaAbout({ name, details }) {
  const {
    whatItIs = [],
    carryOverIntro,
    carryOver = [],
    careersIntro,
    careers = [],
    closing,
  } = details;

  return (
    <section
      aria-labelledby="about-area-heading"
      className="flex flex-col gap-8 rounded-2xl border border-card-line bg-white p-6 text-base leading-[24px] sm:p-10"
    >
      <h2
        id="about-area-heading"
        className="text-[28px] leading-[35px] tracking-[-0.01em]"
      >
        About {name}
      </h2>

      <div className="flex max-w-3xl flex-col gap-3">
        <h3 className="text-xl leading-7 font-semibold">What it is</h3>
        {whatItIs.map((paragraph) => (
          <p key={paragraph.slice(0, 40)}>{paragraph}</p>
        ))}
      </div>

      {carryOver.length > 0 && (
        <div className="flex max-w-3xl flex-col gap-3">
          <h3 className="text-xl leading-7 font-semibold">
            Where these skills carry over
          </h3>
          {carryOverIntro && <p>{carryOverIntro}</p>}
          <ul className="flex flex-col gap-3">
            {carryOver.map((item) => (
              <li key={item.label} className="flex gap-3">
                <span
                  aria-hidden="true"
                  className="mt-[9px] h-2 w-2 shrink-0 rounded-full bg-brand"
                />
                <span>
                  <strong className="font-semibold">{item.label}</strong>{" "}
                  {item.text}
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {careers.length > 0 && (
        <div className="flex flex-col gap-3">
          <h3 className="text-xl leading-7 font-semibold">Adjacent careers</h3>
          {careersIntro && <p className="max-w-3xl">{careersIntro}</p>}
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {careers.map((career) => (
              <li
                key={career.role}
                className="flex flex-col gap-1 rounded-xl bg-brand-faint p-4"
              >
                <strong className="font-semibold text-brand-deep">
                  {career.role}
                </strong>
                <span>{career.text}</span>
              </li>
            ))}
          </ul>
          {closing && <p className="mt-2 max-w-3xl">{closing}</p>}
        </div>
      )}
    </section>
  );
}

export default AreaAbout;
