import type { Project } from "@/lib/github";
import { profile } from "@/lib/profile";

function ProjectLinks({ project }: { project: Project }) {
  return (
    <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2">
      {project.homepage ? (
        <a
          href={project.homepage}
          className="inline-flex items-center border border-phosphor/60 px-4 py-2 text-sm font-medium text-phosphor transition-colors hover:border-phosphor hover:bg-phosphor hover:text-ink"
          rel="noreferrer"
          target="_blank"
        >
          Try it →
        </a>
      ) : null}
      {project.url ? (
        <a
          href={project.url}
          className="text-sm text-copper transition-colors hover:text-fog"
          rel="noreferrer"
          target="_blank"
        >
          Code on GitHub →
        </a>
      ) : null}
      {project.demoNote ? (
        <p className="w-full text-sm text-mist">{project.demoNote}</p>
      ) : null}
    </div>
  );
}

export function Projects({ projects }: { projects: Project[] }) {
  const featured = projects.filter((project) => project.featured);

  return (
    <section id="work" className="border-t border-line bg-ink-2">
      <div className="mx-auto max-w-6xl px-6 py-20 sm:px-8 sm:py-28">
        <p className="font-mono text-[11px] tracking-[0.32em] text-copper uppercase">
          Selected work
        </p>
        <div className="mt-3 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <h2 className="max-w-xl font-serif text-4xl text-fog sm:text-5xl">
            Things I&apos;ve built
          </h2>
          <p className="max-w-sm text-base text-mist">
            All four are live. AI wrote most of the code. The calls under each
            one are mine.
          </p>
        </div>

        <div className="mt-12 grid gap-4">
          {featured.map((project) => (
            <article
              key={project.repo}
              className="border border-line bg-panel/60 p-6 sm:p-8"
            >
              {project.status ? (
                <p className="flex items-center gap-2 text-sm text-phosphor">
                  <span
                    aria-hidden="true"
                    className="inline-block h-2 w-2 rounded-full bg-phosphor"
                  />
                  {project.status}
                </p>
              ) : null}
              <h3 className="mt-3 font-serif text-3xl text-fog sm:text-4xl">
                {project.title}
              </h3>
              {project.subtitle ? (
                <p className="mt-2 text-lg leading-7 text-fog sm:text-xl">
                  {project.subtitle}
                </p>
              ) : null}
              <p className="mt-4 max-w-3xl text-base leading-7 text-mist">
                {project.description}
              </p>
              {project.decisions.length > 0 ? (
                <div className="mt-6 max-w-3xl border-t border-line pt-5">
                  <h4 className="text-sm font-medium text-copper">
                    Calls I made
                  </h4>
                  <ul className="mt-3 space-y-3">
                    {project.decisions.map((decision) => (
                      <li
                        key={decision}
                        className="grid grid-cols-[1rem_1fr] gap-2 text-base leading-7 text-fog/90"
                      >
                        <span aria-hidden="true" className="text-phosphor">
                          –
                        </span>
                        <span>{decision}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}
              {project.tags.length > 0 ? (
                <p className="mt-5 text-sm text-mist">
                  Built with {project.tags.join(" · ")}
                </p>
              ) : null}
              <ProjectLinks project={project} />
            </article>
          ))}
        </div>

        <a
          href={profile.github}
          className="mt-8 inline-block text-base text-mist transition-colors hover:text-phosphor"
          rel="noreferrer"
          target="_blank"
        >
          More on GitHub, including mods for Divinity: Original Sin 2 and
          Dungeon Alchemist →
        </a>
      </div>
    </section>
  );
}
