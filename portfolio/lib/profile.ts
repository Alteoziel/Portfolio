export const profile = {
  name: "Aedin Richardson",
  tagline: "Product · System design · Built with AI",
  location: "Cedar City, Utah",
  headline:
    "I find problems worth solving, design the system and the experience, and ship working software with AI writing the code.",
  status:
    "Software development senior at Southern Utah University, graduating spring 2027. Looking for product management and software engineering roles.",
  method:
    "I don't hand-write most of my code. I focus on what to build and why: the problem, who has it, the system design and the user experience. Then I direct AI coding tools to build it and keep working with them until it works. That way one person can ship real products, and four of mine are live today.",
  bio: "I've been curious about how things work for as long as I can remember, from early game dev to animatronics. Outside of tech, you'll usually find me out on the trail, spending time with family, or playing board games.",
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
