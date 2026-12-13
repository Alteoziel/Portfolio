import { hobbies, profile } from "@/lib/profile";

const steps = [
  {
    label: "Find the problem",
    copy: "Who has it, what they do today, and whether it's worth paying to solve.",
  },
  {
    label: "Design the system",
    copy: "Flows, data model, payments and edge cases, worked out before any code.",
  },
  {
    label: "Ship with AI",
    copy: "I direct AI coding tools to build it, review what they produce, and keep going until it works.",
  },
];

export function About() {
  return (
    <section id="about" className="border-t border-line bg-ink">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 py-20 sm:px-8 sm:py-28 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <p className="font-mono text-[11px] tracking-[0.32em] text-copper uppercase">
            About
          </p>
          <h2 className="mt-3 font-serif text-4xl text-fog sm:text-5xl">
            How I build
          </h2>
          <p className="mt-6 max-w-xl text-lg leading-8 text-fog/90">
            {profile.method}
          </p>
          <ol className="mt-8 max-w-xl space-y-5">
            {steps.map((step, index) => (
              <li key={step.label} className="grid grid-cols-[2rem_1fr] gap-3">
                <span className="font-mono text-sm text-phosphor">
                  0{index + 1}
                </span>
                <div>
                  <p className="text-base font-medium text-fog">{step.label}</p>
                  <p className="mt-1 text-base leading-7 text-mist">
                    {step.copy}
                  </p>
                </div>
              </li>
            ))}
          </ol>
          <p className="mt-8 max-w-xl text-base leading-7 text-mist">
            Software development senior at {profile.school}, graduating{" "}
            {profile.graduation}. {profile.bio}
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
