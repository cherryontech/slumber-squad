import Breadcrumb from "../components/Breadcrumb.jsx";

// About page (/about), linked from the footer. There's no Figma design
// for it yet, so it uses the same layout pieces as the other pages
// (breadcrumb, 48px title, white card on the light blue background).
// TODO (content team): placeholder copy until the real About text is ready.
function AboutPage() {
  return (
    <div className="flex flex-1 flex-col gap-8 px-6 py-10 sm:px-10 lg:px-20 lg:py-14">
      <Breadcrumb
        items={[
          { label: "Home", href: "/" },
          { label: "About", current: true },
        ]}
      />
      <h1 className="text-4xl sm:text-5xl sm:leading-[60px]">
        About GroundWork
      </h1>
      <div className="flex max-w-3xl flex-col gap-4 rounded-2xl border border-brand-line bg-white p-6 text-base leading-[22px] sm:p-8">
        <p>
          GroundWork helps people learn how to use AI at work, one tutorial at a
          time. Each tutorial walks through a real task step by step, with
          prompts you can copy and tips on checking what AI gives you.
        </p>
        <p>It was made by the slumber-squad team at Cherry on Tech.</p>
        <a
          href="/work-areas"
          className="self-start rounded-full bg-brand px-6 py-2 font-semibold text-white hover:bg-brand-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
        >
          Browse Tutorials
        </a>
      </div>
    </div>
  );
}

export default AboutPage;
