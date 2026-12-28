export type Project = {
  repo: string;
  title: string;
  /** One plain line on what it is and who it's for. */
  subtitle: string | null;
  description: string;
  /** Short state, for example "Live" or "Live in early access". */
  status: string | null;
  /** Product and design calls Aedin made, in plain words. */
  decisions: string[];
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
  decisions?: string[];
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
    subtitle: "A budgeting app for your phone that works like YNAB.",
    description:
      "You can share a budget with someone, split your income into categories by percentage, sync your bank, and bring your old YNAB history with you. It installs on your phone like a normal app.",
    status: "Live, with a demo you can try without an account",
    decisions: [
      "Budget by percentage. Instead of typing a dollar amount into every category, you set a percent and new money gets split for you.",
      "Cut it back. It started to feel cluttered, so in December I took a lot off the screen to make it simpler.",
      "Make it open fast. It shows what's saved on your phone first, then syncs your bank in the background.",
    ],
    demoNote: "The demo uses made-up money and needs no account.",
    tags: ["Next.js", "TypeScript", "Supabase", "Plaid"],
    featured: true,
    rank: 2,
    homepage: "https://budget-app-mauve-five.vercel.app/demo/budget",
  },
  "Kami-No-Ko": {
    title: "Kami-No-Ko",
    subtitle:
      "A Japanese study app that goes alongside Irodori, the Japan Foundation's free course.",
    description:
      "Short lessons where you hear, read, say and write each phrase, spaced review so things stick, and speaking practice that's graded on what you actually say.",
    status: "Live",
    decisions: [
      "No streaks or points. It tracks how much Japanese you take in compared to how much you can actually produce, because that's what matters.",
      "One clear next step. The home screen picks one thing to do next, like reviewing cards that are due, instead of asking what you want to work on.",
      "Link, don't copy. The textbooks stay on the Japan Foundation's site. The app links to them and only uses its own practice.",
    ],
    demoNote: "It opens on a level picker. Pick your level to start.",
    tags: ["TypeScript", "Vite", "speech"],
    featured: true,
    rank: 4,
    homepage: "https://kami-no-ko.vercel.app",
    hideGithub: true,
  },
  UnlockStyleEscapeRooms: {
    // TODO(Aedin): consider your own name here; "Unlock" is the name of a
    // commercial card game series.
    title: "Unlock Style Escape Rooms",
    subtitle: "Escape-room card games you play on your phone, solo or with friends.",
    description:
      "I make the games with a separate tool of mine and publish them straight into the app. You can play solo or host a game for friends to join.",
    status: "Live",
    decisions: [
      "Keep the answers off your phone. The game's rules run on the server, so the solutions never get sent to your browser.",
      "Make spoilers hard to hit by accident. The answer key asks twice before it opens.",
    ],
    demoNote:
      "It's meant to be private, so it opens on a password screen. The password is shown right there.",
    tags: ["Next.js", "TypeScript", "Postgres"],
    featured: true,
    rank: 3,
    homepage: "https://unlockstyleescaperooms.vercel.app",
    hideGithub: true,
  },
  OnceItWorks: {
    title: "OnceItWorks",
    subtitle: "See exactly what you're getting. Pay once it works.",
    description:
      "A marketplace for small software tools. Developers post a tool they're about to build, with a checklist of what \u201cdone\u201d means. Buyers reserve it for free and only pay if it does the job. It's in early access and I'm looking for its first users.",
    status: "Live in early access",
    decisions: [
      "Keep the money off the platform. I compared Stripe's setups with checkouts like Polar, Lemon Squeezy and Gumroad, and went with builders selling through their own checkout. That way the site never holds anyone's money, and refunds and sales tax stay with the checkout.",
      "Let builders test before they build. A builder can see if people will reserve a tool before spending weeks making it.",
      "Write decisions down. I keep dated notes on each big call, like refunds, fees and sales tax, so I can change my mind without losing track of why.",
    ],
    tags: ["Next.js", "TypeScript", "Postgres"],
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
    decisions: overlay?.decisions ?? [],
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
