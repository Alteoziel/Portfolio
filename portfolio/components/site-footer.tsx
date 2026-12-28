import { profile } from "@/lib/profile";

type Contact = { href: string; label: string; external?: boolean };

const contacts: Contact[] = [
  { href: `mailto:${profile.email}`, label: profile.email },
  { href: profile.linkedin, label: "LinkedIn", external: true },
  { href: profile.github, label: "GitHub", external: true },
  ...(profile.resumeUrl
    ? [{ href: profile.resumeUrl, label: "Resume (PDF)", external: true }]
    : []),
];

export function SiteFooter() {
  return (
    <footer id="contact" className="border-t border-line bg-ink-2">
      <div className="mx-auto max-w-6xl px-6 py-16 sm:px-8 sm:py-20">
        <p className="font-mono text-[11px] tracking-[0.32em] text-copper uppercase">
          Contact
        </p>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          <div className="border border-line bg-panel/60 p-6 sm:p-8">
            <h2 className="font-serif text-3xl text-fog sm:text-4xl">
              Hiring?
            </h2>
            <p className="mt-4 text-base leading-7 text-mist">
              I&apos;m graduating in {profile.graduation} and looking for
              product management or software engineering roles. Email or
              LinkedIn is the best way to reach me.
            </p>
          </div>
          <div className="border border-line bg-panel/60 p-6 sm:p-8">
            <h2 className="font-serif text-3xl text-fog sm:text-4xl">
              Got an idea you want built?
            </h2>
            <p className="mt-4 text-base leading-7 text-mist">
              Tell me who it&apos;s for and what&apos;s annoying about how they
              do it now. I&apos;d love to hear it.
            </p>
          </div>
        </div>
        <ul className="mt-8 flex flex-wrap gap-x-8 gap-y-3">
          {contacts.map((item) => (
            <li key={item.label}>
              <a
                href={item.href}
                className="text-base text-fog underline decoration-line underline-offset-4 transition-colors hover:text-phosphor hover:decoration-phosphor"
                {...(item.external
                  ? { target: "_blank", rel: "noreferrer" }
                  : {})}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
      <div className="border-t border-line">
        <p className="mx-auto max-w-6xl px-6 py-6 font-mono text-[10px] tracking-[0.16em] text-mist uppercase sm:px-8">
          © {new Date().getFullYear()} {profile.name}
        </p>
      </div>
    </footer>
  );
}
