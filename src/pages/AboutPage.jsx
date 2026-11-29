import Breadcrumb from "../components/Breadcrumb.jsx";

// About page (/about), linked from the footer. There's no Figma design
// for it yet, so it uses the same layout pieces as the other pages
// (breadcrumb, 48px title, white card on the light blue background).
//
// TODO (UX writer): draft copy, to be replaced with the final About text.
//
// Photo: by Christina @ wocintechchat.com M (@wocintechchat) on Unsplash,
// Unsplash License. It has real alt text (not alt="") because the group
// shot says something the words don't: this is a community.
//
// Accessibility: one <h1>, an <h2> per section, so NVDA users can jump
// between "Why we built it", "How it works" and "Who made it".

const sectionHeading = "text-2xl leading-8 font-semibold";

function AboutPage() {
  return (
    <div className="flex flex-1 flex-col gap-8 px-6 py-10 sm:px-10 lg:px-20 lg:py-14">
      <Breadcrumb
        items={[
          { label: "Home", href: "/" },
          { label: "About", current: true },
        ]}
      />
      <h1 className="text-4xl tracking-[-0.02em] sm:text-5xl sm:leading-[60px]">
        About GroundWork
      </h1>

      {/* Photo on top on phones, tablets and small laptops; photo left,
          text right on wide screens (the group is wide, so it needs the room).
          The photo comes first in the code either way, so the reading order
          (photo description, then text) is the same for screen readers. */}
      <div className="grid overflow-hidden rounded-2xl border border-card-line bg-white xl:grid-cols-2">
        <img
          src="/images/about.jpg"
          alt="A group of women smiling together in an open office."
          width="1169"
          height="780"
          className="aspect-[16/9] h-full w-full object-cover object-[50%_80%] xl:aspect-auto xl:object-[50%_75%]"
        />

        <div className="flex flex-col justify-center gap-8 p-6 text-base leading-[22px] sm:p-8 xl:p-10">
          <section
            aria-labelledby="why-heading"
            className="flex flex-col gap-3"
          >
            <h2 id="why-heading" className={sectionHeading}>
              Why we built it
            </h2>
            <p>
              AI is changing how work gets done, but not everyone gets the same
              encouragement to try it. GroundWork is for women and people of
              marginalized genders who want to build real AI skills for their
              jobs, at their own pace, without needing anyone&rsquo;s
              permission.
            </p>
          </section>

          <section
            aria-labelledby="how-heading"
            className="flex flex-col gap-3"
          >
            <h2 id="how-heading" className={sectionHeading}>
              How it works
            </h2>
            <p>
              Pick your work area, choose a task you actually do, and follow a
              short tutorial. Each one gives you a prompt to copy, an example to
              learn from, and a checklist for reviewing what AI gives you,
              because you&rsquo;re still the expert. No account needed.
            </p>
          </section>

          <section
            aria-labelledby="who-heading"
            className="flex flex-col gap-3"
          >
            <h2 id="who-heading" className={sectionHeading}>
              Who made it
            </h2>
            <p>
              GroundWork was built by the slumber-squad team at Cherry on Tech.
            </p>
          </section>

          <a
            href="/work-areas"
            className="self-start rounded-full bg-brand px-6 py-2 font-semibold text-white hover:bg-brand-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
          >
            Browse Tutorials
          </a>
        </div>
      </div>
    </div>
  );
}

export default AboutPage;
