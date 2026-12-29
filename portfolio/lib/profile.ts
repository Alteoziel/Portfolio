export const profile = {
  name: "Aedin Richardson",
  tagline: "Product · UX · System design",
  location: "Cedar City, Utah",
  headline:
    "I design and launch apps. Four are live right now: a software marketplace, a budgeting app, a Japanese study app and an escape-room card game.",
  status:
    "I'm a software development senior at Southern Utah University, graduating in spring 2027, and I'm looking for product management or software engineering roles.",
  githubUser: "Alteoziel",
  github: "https://github.com/Alteoziel",
  linkedin: "https://www.linkedin.com/in/aedin-richardson",
  email: "aedinrichardson@gmail.com",
  // TODO(Aedin): add your resume PDF to portfolio/public/ and set this to its
  // path, for example "/aedin-richardson-resume.pdf". The Resume buttons in the
  // header, hero and contact section appear automatically once it's set.
  resumeUrl: null as string | null,
  school: "Southern Utah University",
  graduation: "spring 2027",
} as const;

export const hobbies = [
  {
    label: "Mountain biking",
    copy: "If you see me riding a bike, I'm either commuting around town or on a trail with someone not too far behind me.",
  },
  {
    label: "Games",
    copy: "Almost every day you'll find me with my wife or a friend, playing a board game or something on a screen.",
  },
  {
    label: "Engineering",
    copy: "Not a day goes by without a couple of hours spent designing a solution, building an animatronic, or exploring the limits of AI.",
  },
] as const;
