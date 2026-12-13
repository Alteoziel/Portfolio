import { CircuitField } from "@/components/circuit-field";
import { profile } from "@/lib/profile";

type Cta = { href: string; label: string; external: boolean; primary?: boolean };

const ctas: Cta[] = [
  { href: "#work", label: "See the work", external: false, primary: true },
  ...(profile.resumeUrl
    ? [{ href: profile.resumeUrl, label: "Resume", external: true }]
    : []),
  { href: profile.linkedin, label: "LinkedIn", external: true },
  { href: `mailto:${profile.email}`, label: "Email", external: false },
  { href: profile.github, label: "GitHub", external: true },
];

const proof = [
  "Pay-on-delivery software marketplace",
  "Budgeting app with bank sync",
  "Japanese study app",
  "Escape-room card game",
];

export function Hero() {
  return (
    <section
      id="top"
      className="relative isolate flex min-h-[86svh] flex-col justify-end overflow-hidden"
    >
      <CircuitField />
      <div className="hero-grid pointer-events-none absolute inset-0 opacity-40" />
      <div className="relative z-10 mx-auto w-full max-w-6xl px-6 pb-14 pt-28 sm:px-8 sm:pb-20">
        <p className="font-mono text-[11px] tracking-[0.32em] text-copper uppercase">
          {profile.location}
        </p>
        <h1 className="mt-5 max-w-4xl font-serif text-[clamp(3.2rem,11vw,7.5rem)] leading-[0.9] text-fog">
          {profile.name}
        </h1>
        <p className="mt-7 font-mono text-sm tracking-[0.2em] text-phosphor uppercase sm:text-base">
          {profile.tagline}
        </p>
        <p className="mt-5 max-w-2xl text-xl leading-8 text-fog sm:text-2xl sm:leading-9">
          {profile.headline}
        </p>
        <p className="mt-4 max-w-2xl text-base leading-7 text-mist sm:text-lg">
          {profile.status}
        </p>
        <ul
          aria-label="Live products"
          className="mt-6 flex max-w-3xl flex-wrap gap-2"
        >
          {proof.map((item) => (
            <li
              key={item}
              className="border border-line bg-ink/60 px-3 py-1 text-sm text-mist backdrop-blur-sm"
            >
              {item}
            </li>
          ))}
        </ul>
        <div className="mt-8 flex flex-wrap gap-3">
          {ctas.map((cta) => (
            <a
              key={cta.label}
              href={cta.href}
              className={
                cta.primary
                  ? "inline-flex items-center border border-phosphor bg-phosphor px-5 py-2.5 text-sm font-medium text-ink transition-colors hover:bg-fog"
                  : "inline-flex items-center border border-line bg-ink/50 px-4 py-2.5 text-sm text-fog backdrop-blur-sm transition-colors hover:border-phosphor hover:text-phosphor"
              }
              {...(cta.external
                ? { target: "_blank", rel: "noreferrer" }
                : {})}
            >
              {cta.label}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
