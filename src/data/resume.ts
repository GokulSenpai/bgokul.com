/**
 * The resume, in one place. The Resume page (src/pages/resume.astro) and
 * the printable PDF (src/pages/resume/print.astro, saved as
 * public/resume.pdf by `npm run resume:pdf`) are both built from this
 * file, so they never disagree.
 *
 * To update the resume: edit this file, run `npm run resume:pdf`, commit.
 * Note text may hold a simple <a> link (site links start with "/").
 */

export const PROFILE = {
  name: "Gokul Naga Sai",
  role: "Game Designer",
  employer: { name: "Electronic Arts", url: "https://www.ea.com" },
  location: "Hyderabad, India",
  site: "bgokul.com",
  /** Two lines at the top of the PDF: who you are, at a glance. */
  summary:
    "Game designer with 6 years across live ops, systems and narrative design. At EA I design and run live events for NBA, Madden, Need for Speed and College Football. I prototype on paper first, then in Unity or Godot.",
  bio: "When I'm not designing games, I write stories and build worlds. I also read, explore on my motorcycle, and try more new things than I have time for.",
};

/** The headline numbers, as on the page. */
export const FIGURES: { value: string; label: string }[] = [
  { value: "6", label: "years making games" },
  { value: "5", label: "EA titles" },
  { value: "50+", label: "games designed" },
  // Google Play install badges, read Nov 2026 (lower bounds): NBA Live
  // Mobile 100M+ (seen signed in; the page is hidden from anyone without
  // the app), NFS No Limits 100M+, BYJU'S 100M+, Madden NFL Mobile 10M+,
  // Jigsaw Puzzle Explorer 5M+, EA College Football Mobile 100K+. Chhota
  // Bheem (App Store, no counts) isn't included. Reach, not authorship:
  // the label says "games I've worked on".
  { value: "315M+", label: "downloads across games I've worked on" },
];

export type Tag = "new" | "tuned" | "improved" | "result" | "award";
export type Release = {
  id: string;
  version: string;
  /** Short name for the version index. */
  short: string;
  live?: boolean;
  role: string;
  place: string;
  /** Company website; the name links here instead of using their logo. */
  url?: string;
  /** Sampled from the company's logo (PlaySimple is white). */
  brand: string;
  dates: string;
  /** Games in this build: a name, or [name, store link]. */
  titles?: (string | [string, string])[];
  /** Note text may hold a simple <a> link. */
  notes: [Tag, string][];
};

export const RELEASES: Release[] = [
  {
    id: "ea",
    version: "4.0",
    short: "EA",
    live: true,
    role: "Game Designer",
    place: "Electronic Arts",
    url: "https://www.ea.com",
    brand: "#2459f7",
    dates: "May 2024 – now",
    titles: [
      ["Madden NFL", "https://play.google.com/store/apps/details?id=com.ea.gp.maddennfl21mobile&hl=en_US"],
      ["College Football", "https://play.google.com/store/apps/details?id=com.ea.gp.collegefbmobile&hl=en_US"],
      ["Need for Speed", "https://play.google.com/store/apps/details?id=com.ea.game.nfs14_row&hl=en_US"],
      // NBA Live and NBA Next are the same app. Its store page
      // (com.ea.gp.nbamobile) only opens for people who already have the
      // app; anyone else gets "Not found" (checked Nov 2026), so no link.
      // Its installs (100M+) still count in the downloads figure.
      "NBA Live",
      "NBA Next",
    ],
    notes: [
      ["new", "Designed and ran live events across NBA, Madden, NFS, and College Football."],
      ["new", "Owned a live game mode from setup to launch, and trained the team to run it."],
      ["new", "Made event templates and features that players praised in community feedback. The NBA Love Promo was mine."],
      ["tuned", "Tested ideas with paper and Unity prototypes before they went into production."],
      ["improved", "Built templates and guides that cut the team's documentation and build time by about half."],
      ["improved", "Ramped up quickly on each new title, mentored a new designer, and never missed a deadline."],
      ["award", `Won our studio's first game jam with <a href="/portfolio/design/project-reboot">Project Reboot</a>.`],
    ],
  },
  {
    id: "playsimple",
    version: "3.0",
    short: "PlaySimple",
    role: "Jr. Game Designer",
    place: "PlaySimple Games",
    url: "https://www.playsimple.in",
    brand: "#ffffff",
    dates: "Oct 2022 – Mar 2023",
    titles: [["Jigsaw", "https://play.google.com/store/apps/details?id=in.playsimple.jigsaw_puzzle&hl=en"]],
    notes: [
      ["new", "Designed the Story Event, a hit for retention and engagement that other games in the studio wanted to copy."],
      ["new", "Designed the first-time user flow, progression and puzzle-piece sorting."],
      ["tuned", "Tuned the sorting with paper prototypes and in-person playtests."],
      ["new", "Shipped one large or two small features a week, backed by market research and content analysis."],
    ],
  },
  {
    id: "byjus",
    version: "2.0",
    short: "BYJU'S",
    role: "Game Designer",
    place: "BYJU'S",
    url: "https://byjus.com",
    brand: "#813589",
    dates: "Oct 2021 – Oct 2022",
    titles: [["BYJU'S – The Learning App", "https://play.google.com/store/apps/details?id=com.byjus.thelearningapp&hl=en_IN&gl=US"]],
    notes: [
      ["new", "Designed 50+ learning games for children in 2D, 3D and VR, working on two or three storyboards a week."],
      ["result", "Achieved completion above 70% across 200+ experiences."],
      ["improved", "Built templates for producing games at scale. Took each game from its learning objective through the design doc, vendor art reviews and playtesting."],
    ],
  },
  {
    id: "gamitronics",
    version: "1.0",
    short: "Gamitronics",
    role: "Gameplay Programmer Intern",
    place: "Gamitronics",
    url: "https://www.gamitronics.com",
    brand: "#ffa743",
    dates: "Jul 2020 – Jan 2021",
    titles: [
      ["Chhota Bheem", "https://apps.apple.com/us/app/play-with-mighty-little-bheem/id1543145665"],
      // Not on the stores any more.
      "Servo Drive",
    ],
    notes: [
      ["new", "Built games for clients on several platforms."],
      ["improved", "Maintained a shipped title and added a new in-game event to it."],
    ],
  },
  {
    id: "university",
    version: "0.1",
    short: "University",
    role: "Bachelor of Technology, Computer Science",
    place: "Jawaharlal Nehru Fine Arts University",
    brand: "#a3a3a3",
    dates: "2017 – 2021",
    notes: [["result", "Graduated with a CGPA of 9.0."]],
  },
];

// The game engines: shown under the role at the top, and heading the
// system requirements. Each in its own brand colour.
export const ENGINES = [
  { name: "Godot", colour: "#478cbf" },
  { name: "Unity", colour: "#e8e8e8" },
];

// System requirements, in the order given.
export const REQUIREMENTS: { label: string; items: string[]; engines?: boolean }[] = [
  // Engines lead (they're what most studios ask about first), styled
  // bigger than the rest.
  { label: "Engines", items: ENGINES.map(e => e.name), engines: true },
  {
    label: "Design",
    items: [
      "Paper prototyping",
      "Playtesting",
      "Breakdowns",
      "Googling",
      "Design docs",
      "Onboarding (FTUE)",
      "Systems & progression",
      "Live ops",
      "Economy & rewards",
      "Narrative design",
    ],
  },
  {
    label: "Build",
    items: ["C#", "XML", "Git", "Spreadsheets", "Figma", "Photoshop", "FL Studio"],
  },
  { label: "Languages", items: ["English", "Hindi", "Telugu"] },
];
