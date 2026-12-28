import { hobbies, profile } from "@/lib/profile";

export function About() {
  return (
    <section id="about" className="border-t border-line bg-ink">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 py-20 sm:px-8 sm:py-28 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <p className="font-mono text-[11px] tracking-[0.32em] text-copper uppercase">
            About
          </p>
          <h2 className="mt-3 font-serif text-4xl text-fog sm:text-5xl">
            Hey, I&apos;m Aedin
          </h2>
          <p className="mt-6 max-w-xl text-lg leading-8 text-fog/90">
            I&apos;m finishing a software development degree at{" "}
            {profile.school}. I&apos;ll be upfront: AI writes most of my code.
            What I&apos;m good at is figuring out what&apos;s worth building,
            how it should work, and what could go wrong with it.
          </p>
          <p className="mt-4 max-w-xl text-base leading-7 text-mist">
            Since AI writes the code, I don&apos;t just trust it. On my bigger
            apps, every change has to pass automatic checks before it goes
            live: security scans, tests that throw bad input at it, and a
            review page where I approve or reject it.
          </p>
          {/* TODO(Aedin): confirm the student programmer job line, taken from
              your August 2026 email to your advisor. */}
          <p className="mt-4 max-w-xl text-base leading-7 text-mist">
            I&apos;ve also worked as a student programmer for SUU, and honestly
            I learned way more there than I would have on my own.
          </p>
        </div>
        <ul className="space-y-8 self-start border-l border-line pl-6 sm:pl-8">
          {hobbies.map((hobby) => (
            <li key={hobby.label}>
              <p className="text-sm font-medium text-phosphor">
                {hobby.label}
              </p>
              <p className="mt-2 text-base leading-7 text-mist">{hobby.copy}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
