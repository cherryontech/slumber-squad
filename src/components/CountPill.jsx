// Small outlined pill on work area cards.
// - Available areas: how many finished tutorials it has ("1 tutorial").
//   It counts tutorials, not tasks, so the number matches what you'll
//   actually find when you open the area.
// - Coming soon areas: "Coming soon" instead of a number.
// The words are visible (not just the number), so the pill means the same
// thing to everyone, sighted or using a screen reader.
function CountPill({ count, comingSoon = false, id }) {
  return (
    <span
      id={id}
      className={`inline-flex h-[26px] items-center rounded-full border px-3 text-base leading-[18px] whitespace-nowrap ${
        comingSoon
          ? "border-line bg-white text-muted-text"
          : "border-ink bg-white text-ink"
      }`}
    >
      {comingSoon
        ? "Coming soon"
        : `${count} ${count === 1 ? "tutorial" : "tutorials"}`}
    </span>
  );
}

export default CountPill;
