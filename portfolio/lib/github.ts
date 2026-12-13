export type Project = {
  repo: string;
  title: string;
  /** One plain line on what it is and who it's for. */
  subtitle: string | null;
  description: string;
  /** Short state, for example "Live" or "Live in early access". */
  status: string | null;
  /** The problem and who has it. Only shown when filled in. */
  problem: string | null;
  /** The product or system-design call worth talking about. */
  decision: string | null;
  /** What happened: real users, usage or what you learned. Only shown when filled in. */
  result: string | null;
  /** What a visitor meets when they open the demo, so a sign-in never surprises them. */
  demoNote: string | null;
  url: string | null;
  homepage: string | null;
  language: string | null;
  tags: string[];
  featured: boolean;
  /** Lower shows first among featured projects. */
  rank: number;
  pushedAt: string;
};

type Overlay = {
  title: string;
  subtitle?: string;
  description: string;
  status?: string;
  problem?: string;
  decision?: string;
  result?: string;
  demoNote?: string;
  tags: string[];
  featured?: boolean;
  rank?: number;
  hide?: boolean;
  homepage?: string;
  /** Private repos: show live demo only, no public GitHub link. */
  hideGithub?: boolean;
};

type GithubRepo = {
  name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  language: string | null;
  fork: boolean;
  archived: boolean;
  pushed_at: string;
  topics?: string[];
};

const GITHUB_USER = "Alteoziel";

/** Copy and ranking that GitHub's empty descriptions don't provide. */
const overlays: Record<string, Overlay> = {
  "Budget-App": {
    title: "Alte' Budgeting",
    subtitle: "A phone-first budget for people who like the YNAB method.",
    description:
      "Share budgets with others, assign categories by percentage, sync your bank through Plaid, and bring your history over with a YNAB CSV import. Signs in with passkeys and installs like an app that works offline.",
    status: "Live",
    // TODO(Aedin): who wanted this and why YNAB didn't fit them (price, sharing, phone use).
    // problem: "",
    // TODO(Aedin): add your reason after "because", in your own words.
    decision:
      "Categories are funded by percentage of income instead of fixed dollar amounts.",
    // TODO(Aedin): who uses it today, for example your household since a given month.
    // result: "",
    demoNote: "Opens on a sign-in screen.",
    tags: ["Next.js", "TypeScript", "Supabase", "Plaid", "installable app"],
    featured: true,
    rank: 2,
    homepage: "https://budget-app-mauve-five.vercel.app",
  },
  "Kami-No-Ko": {
    title: "Kami-No-Ko",
    subtitle: "A Japanese study app built for practice that sticks.",
    description:
      "Playlist quizzes, focused reading and speaking drills, grading of your spoken answers from a transcript, and whole-page book translation.",
    status: "Live",
    // TODO(Aedin): one line on what Irodori is, since the first screen names it.
    // TODO(Aedin): the problem you were solving and your key design call.
    demoNote: "Opens on a level picker. Choose your level to start.",
    tags: ["TypeScript", "Vite", "speech", "installable app"],
    featured: true,
    rank: 4,
    homepage: "https://kami-no-ko.vercel.app",
    hideGithub: true,
  },
  UnlockStyleEscapeRooms: {
    // TODO(Aedin): consider your own name here; "Unlock" is the name of a
    // commercial card game series.
    title: "Unlock Style Escape Rooms",
    subtitle: "Original escape-room card adventures you play in the browser.",
    description:
      "Pick a room, work through the cards and codes, and go door to door through each scenario. Installs like an app.",
    status: "Live",
    // TODO(Aedin): remove the password screen, or say here why it's there.
    demoNote: "Opens on a password screen, with the password shown on it.",
    tags: ["Next.js", "TypeScript", "games", "installable app"],
    featured: true,
    rank: 3,
    homepage: "https://unlockstyleescaperooms.vercel.app",
    hideGithub: true,
  },
  OnceItWorks: {
    title: "OnceItWorks",
    subtitle: "Reserve the software you need. Pay once it works.",
    description:
      "A two-sided marketplace. Independent developers list the tools they're about to build, with a plain checklist of what \u201cdone\u201d means. Buyers reserve at today's price with no card, then test the delivery against that same checklist.",
    status: "Live in early access, looking for its first users",
    decision:
      "The platform never touches the money. Builders sell through their own Polar, Lemon Squeezy, Creem or Gumroad checkout, so refunds and taxes stay with the payment provider.",
    // TODO(Aedin): listings, reservations or builder conversations so far, once you have them.
    // result: "",
    tags: ["Next.js", "TypeScript", "marketplace"],
    featured: true,
    rank: 1,
    homepage: "https://once-it-works.vercel.app",
    hideGithub: true,
  },
  "Shadow-AI-Gateway": {
    title: "Shadow AI Gateway",
    description: "",
    tags: [],
    hide: true,
  },
  "Project-Omnis-AuraHUD.Life-Aura-AI-": {
    title: "AuraHUD / Project Omnis",
    description: "",
    tags: [],
    hide: true,
  },
  Schoolwork: {
    title: "Schoolwork",
    description:
      "Python coursework from Southern Utah University — the algorithms and assignments sitting under the rest of the stack.",
    tags: ["Python"],
  },
  Portfolio: {
    title: "Portfolio",
    description: "This site.",
    tags: [],
    hide: true,
  },
};

/** Always-available cards, including private apps the public GitHub API omits. */
const fallbackRepos: GithubRepo[] = [
  {
    name: "Budget-App",
    description: null,
    html_url: "https://github.com/Alteoziel/Budget-App",
    homepage: "https://budget-app-mauve-five.vercel.app",
    language: "TypeScript",
    fork: false,
    archived: false,
    pushed_at: "2026-08-21T15:28:23Z",
  },
  {
    name: "Kami-No-Ko",
    description: null,
    html_url: "https://github.com/Alteoziel/Kami-No-Ko",
    homepage: "https://kami-no-ko.vercel.app",
    language: "TypeScript",
    fork: false,
    archived: false,
    pushed_at: "2026-09-11T18:25:14Z",
  },
  {
    name: "UnlockStyleEscapeRooms",
    description: null,
    html_url: "https://github.com/Alteoziel/UnlockStyleEscapeRooms",
    homepage: "https://unlockstyleescaperooms.vercel.app",
    language: "TypeScript",
    fork: false,
    archived: false,
    pushed_at: "2026-10-21T22:36:09Z",
  },
  {
    name: "OnceItWorks",
    description: null,
    html_url: "https://github.com/Alteoziel/OnceItWorks",
    homepage: "https://once-it-works.vercel.app",
    language: "TypeScript",
    fork: false,
    archived: false,
    pushed_at: "2026-11-04T21:06:11Z",
  },
  {
    name: "Schoolwork",
    description: null,
    html_url: "https://github.com/Alteoziel/Schoolwork",
    homepage: null,
    language: "Python",
    fork: false,
    archived: false,
    pushed_at: "2026-03-16T14:16:19Z",
  },
];

function toProject(repo: GithubRepo): Project | null {
  const overlay = overlays[repo.name];
  if (overlay?.hide) return null;

  const title = overlay?.title ?? repo.name.replace(/-/g, " ");
  const description =
    overlay?.description ??
    repo.description ??
    "A project on GitHub.";
  const tags =
    overlay?.tags ??
    (repo.topics && repo.topics.length > 0
      ? repo.topics
      : repo.language
        ? [repo.language]
        : []);
  const homepage =
    overlay?.homepage ??
    (repo.homepage && repo.homepage.trim().length > 0
      ? repo.homepage
      : null);

  return {
    repo: repo.name,
    title,
    subtitle: overlay?.subtitle ?? null,
    description,
    status: overlay?.status ?? null,
    problem: overlay?.problem ?? null,
    decision: overlay?.decision ?? null,
    result: overlay?.result ?? null,
    demoNote: overlay?.demoNote ?? null,
    url: overlay?.hideGithub ? null : repo.html_url,
    homepage,
    language: repo.language,
    tags,
    featured: overlay?.featured ?? false,
    rank: overlay?.rank ?? 99,
    pushedAt: repo.pushed_at,
  };
}

async function fetchGithubRepos(): Promise<GithubRepo[] | null> {
  const headers: HeadersInit = {
    Accept: "application/vnd.github+json",
    "User-Agent": "aedin-richardson-portfolio",
    "X-GitHub-Api-Version": "2022-11-28",
  };

  if (process.env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }

  try {
    const response = await fetch(
      `https://api.github.com/users/${GITHUB_USER}/repos?per_page=100&sort=pushed`,
      {
        headers,
        next: { revalidate: 3600 },
      },
    );

    if (!response.ok) return null;
    return (await response.json()) as GithubRepo[];
  } catch {
    return null;
  }
}

export async function getProjects(): Promise<Project[]> {
  const repos = (await fetchGithubRepos()) ?? fallbackRepos;

  const projects = repos
    .filter((repo) => !repo.fork && !repo.archived)
    .map(toProject)
    .filter((project): project is Project => project !== null);

  const seen = new Set(projects.map((project) => project.repo));
  for (const fallback of fallbackRepos) {
    if (seen.has(fallback.name)) continue;
    const extra = toProject(fallback);
    if (extra) projects.push(extra);
  }

  return projects.sort((a, b) => {
    if (a.featured !== b.featured) return a.featured ? -1 : 1;
    if (a.rank !== b.rank) return a.rank - b.rank;
    return Date.parse(b.pushedAt) - Date.parse(a.pushedAt);
  });
}
