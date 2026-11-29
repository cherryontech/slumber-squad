// Small outlined pill showing how many tasks an area has.
// Sighted users see just the number (like the mockup); screen readers
// hear "3 tasks" thanks to the visually hidden word.
function CountPill({ count, id }) {
  return (
    <span
      id={id}
      className="inline-flex h-[26px] items-center rounded-full border border-ink bg-white px-3 text-base leading-[18px] text-ink"
    >
      {count}
      <span className="sr-only"> {count === 1 ? "task" : "tasks"}</span>
    </span>
  );
}

export default CountPill;
