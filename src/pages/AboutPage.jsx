// About page (/about), linked from the footer.
// TODO (content team): placeholder copy until the real About text is ready.
// The page's layout gets its proper design in a later step.
function AboutPage() {
  return (
    <div className="flex-1 px-6 py-14 sm:px-10 lg:px-20">
      <h1 className="text-4xl sm:text-5xl">About GroundWork</h1>
      <div className="mt-6 grid max-w-3xl gap-4 text-base leading-[22px]">
        <p>
          GroundWork helps people learn how to use AI at work, one tutorial at a
          time. Each tutorial walks through a real task step by step, with
          prompts you can copy and tips on checking what AI gives you.
        </p>
        <p>It was made by the slumber-squad team at Cherry on Tech.</p>
      </div>
    </div>
  );
}

export default AboutPage;
