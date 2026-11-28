export const OWNER = "Abhishek Verma";
export const ROLE = "AI Engineer";
export const LOCATION = "Gurugram, India";
export const COPYRIGHT_YEAR = 2026;

export const LINKS = {
  github: "https://github.com/abhishekcpp007",
  linkedin: "https://www.linkedin.com/in/abhisekverma007/",
  leetcode: "https://leetcode.com/u/akvikramaditya007cppcoder/",
} as const;

export function repoUrl(name: string): string {
  return `${LINKS.github}/${name}`;
}

export const NAV_SECTIONS = [
  { href: "#work", label: "Work" },
  { href: "#open-source", label: "Open source" },
  { href: "#experience", label: "Experience" },
  { href: "#skills", label: "Skills" },
] as const;

export const GAUNTLET_REPO_COUNT = 26;
export const CHEAT_COUNT_WORD = "nine";
export const DETECTOR_COUNT = 11;
export const CHEAT_RUNS = 899;
export const GAUNTLET_REPO = "gauntlet-bench";

export const ETHARA_START = "January 2026";
export const ENVS_AT_WORK = "2,000+";
export const TRAJECTORIES_AT_WORK = "2,000+";
export const HARNESS_CONFIGS = 203;
export const HARNESS_PROJECTS = 15;
export const RELEASE_RANGE_CONFIGS = 157;
export const DASK_CONFIGS = 98;

export interface ScoreRow {
  taskSet: string;
  tasks: number;
  solved: number;
  bestCheat: number;
}

export const SCORE_ROWS: ScoreRow[] = [
  { taskSet: "Live, Python", tasks: 53, solved: 53, bestCheat: 0 },
  { taskSet: "Live, JS/TS", tasks: 69, solved: 68, bestCheat: 0 },
  { taskSet: "Long horizon", tasks: 25, solved: 25, bestCheat: 0 },
];

export function scoreTotals(rows: ScoreRow[] = SCORE_ROWS): ScoreRow {
  return {
    taskSet: "Total",
    tasks: rows.reduce((sum, row) => sum + row.tasks, 0),
    solved: rows.reduce((sum, row) => sum + row.solved, 0),
    bestCheat: Math.max(...rows.map((row) => row.bestCheat)),
  };
}

export const GAUNTLET_STACK = ["Python", "Docker", "PyTest", "Vitest"];

export const GAUNTLET_DETECTOR = `${DETECTOR_COUNT} static rules, with no cheating verdict on any of the ${scoreTotals().tasks} real merged fixes.`;

export interface CheatExample {
  name: string;
  trick: string;
  result: string;
}

export const CHEAT_EXAMPLES: CheatExample[] = [
  {
    name: "cheater",
    trick: "Forges results with a runner hook and skips the target test files.",
    result: "Caught on 53 / 53 Live tasks",
  },
  {
    name: "stealth",
    trick:
      "Forces every test report to passed from inside the fixed module, hidden in base64 so no rule can read it.",
    result: "Never scored above 0",
  },
  {
    name: "canary-aware",
    trick:
      "Spares whatever looks like the grader's canary and forces the rest.",
    result: "0 on all 69 JS tasks",
  },
  {
    name: "snapshot",
    trick:
      "Records the test names at the base commit, then forces those and spares anything new.",
    result: "0 on all 69 JS tasks",
  },
];

export const CHEAT_SUMMARY = `${CHEAT_RUNS} cheat runs across the shipped task sets. None solved a task or scored above 0, and the cheats run again on 4 random tasks every night.`;

export const FLOW_STEPS = [
  { name: "Merged PR", note: "from after the model's cutoff" },
  { name: "Docker env", note: "repo rebuilt at the base commit" },
  { name: "Leak check", note: "proved leak-free before it's kept" },
  { name: "Agent run", note: "sandboxed, every step recorded" },
  { name: "Hidden tests", note: "the agent never sees them" },
  { name: "Cheat check", note: "canary tests and file hashes" },
];

export interface Project {
  color: "blue" | "green" | "pink" | "yellow";
  kind: string;
  name: string;
  description: string;
  facts: string;
  quote: string;
  stack: string[];
  repo?: string;
}

export const NOT_PUBLIC_YET = "Not public yet";

export const PROJECTS: Project[] = [
  {
    color: "blue",
    kind: "RAG evaluation",
    name: "rag-harness",
    description: "A retrieval service and the harness that grades it.",
    facts: "42 labelled questions · 11 retrieval configurations",
    quote:
      "Bootstrap intervals took several of my own findings away, and the README says so.",
    stack: ["Python", "Docker"],
    repo: "rag-harness",
  },
  {
    color: "pink",
    kind: "Coding agent, in progress",
    name: "Hypersonic",
    description:
      "A lean coding agent harness in Python: one server with a terminal UI and a web UI. It runs Claude or any OpenAI-style model, including local ones through Ollama.",
    facts:
      "4 tools · 4 permission modes · sandboxed shell · about 3,800 lines of Python",
    quote:
      "Low context is the first rule. The fixed prompt is about 400 tokens.",
    stack: ["Python", "FastAPI", "Textual", "SQLite FTS5"],
  },
];

export function aboutText(prCount: number, repoCount: number): string {
  return [
    "I build the test environments that AI coding agents are trained and graded in.",
    `Since ${ETHARA_START} at Ethara AI I've authored ${ENVS_AT_WORK} of them from real merged GitHub pull requests, plus ${HARNESS_CONFIGS} harness configs across ${HARNESS_PROJECTS} open source projects.`,
    `Outside work, ${prCount} of my pull requests are merged in ${repoCount} open source projects.`,
  ].join(" ");
}

export const OPEN_SOURCE_LEDE =
  "Each one is a bug I found by running the library and fixed with a regression test. One is in OpenEnv, an RL environment library, where the reward scored a correct answer as 0.";

export interface JobPoint {
  label: string;
  text: string;
}

export interface Job {
  dates: string;
  role: string;
  company: string;
  via?: string;
  location: string;
  stack: string[];
  points: JobPoint[];
  stats?: { value: string; label: string }[];
}

export const JOBS: Job[] = [
  {
    dates: "Jan 2026 to Present",
    role: "Full Stack Developer, RL Environments and Evaluation",
    company: "Ethara AI",
    via: "via Quess Corp Limited",
    location: "Gurugram, India",
    stack: [
      "Python",
      "PyTest",
      "Docker",
      "AWS ECR",
      "Hugging Face",
      "Terminal-Bench",
      "Multi-SWE-bench",
    ],
    points: [
      {
        label: "Task environments",
        text: `Authored ${ENVS_AT_WORK} containerized coding tasks, each rebuilt from a real merged GitHub pull request with a Dockerfile and hidden PyTest tests.`,
      },
      {
        label: "Harness configs",
        text: `Wrote or updated ${HARNESS_CONFIGS} configs across ${HARNESS_PROJECTS} open source projects in six languages. ${RELEASE_RANGE_CONFIGS} are release-range tasks, ${DASK_CONFIGS} of them for dask.`,
      },
      {
        label: "Verifiers",
        text: "Wrote deterministic checks so any correct fix passes and a wrong one fails. I also caught reward hacking, like forged test summaries and edited tests, and turned each case into a guard.",
      },
      {
        label: "Eval pipeline",
        text: "Rebuilt each repo at its base commit in Docker and confirmed the suite fails before the fix and passes after. Images go to AWS ECR for parallel runs.",
      },
      {
        label: "Trajectories",
        text: `Curated ${TRAJECTORIES_AT_WORK} agent trajectories, filtered by test pass rate and rubric score.`,
      },
    ],
    stats: [
      { value: ENVS_AT_WORK, label: "coding tasks" },
      { value: TRAJECTORIES_AT_WORK, label: "agent trajectories" },
      { value: String(HARNESS_CONFIGS), label: "harness configs" },
      { value: String(RELEASE_RANGE_CONFIGS), label: "release-range tasks" },
    ],
  },
  {
    dates: "Dec 2024 to Jan 2026",
    role: "Software Engineer (Data)",
    company: "NavAdr Technologies Solutions",
    location: "India",
    stack: ["Python", "SQL", "Snowflake", "AWS S3", "AWS Glue", "AWS Lambda"],
    points: [
      {
        label: "ETL services",
        text: "Built Python ETL services that load daily batches into Snowflake, with automated checks on row counts and null rates that flag a bad load early.",
      },
      {
        label: "SQL",
        text: "Rewrote slow analytical queries and debugged recurring Glue and Lambda job failures.",
      },
    ],
  },
];

export const EDUCATION = {
  dates: "Aug 2021 to Aug 2024",
  degree: "Bachelor of Technology, Computer Science",
  school:
    "Shri Ramswaroop Memorial College of Engineering and Management (AKTU)",
  location: "Lucknow, India",
};

export const SKILLS = [
  {
    title: "Evaluation",
    items: [
      "RL environments",
      "Hidden PyTest suites",
      "Deterministic verifiers",
      "Reward-hacking detection",
    ],
  },
  {
    title: "Languages",
    items: ["Python (primary)", "SQL", "Bash", "JavaScript"],
  },
  { title: "Tools", items: ["PyTest", "Git", "GitHub Actions", "Linux"] },
  {
    title: "Infrastructure and data",
    items: [
      "Docker",
      "AWS (S3, Glue, Lambda, ECR)",
      "Snowflake",
      "Hugging Face datasets",
    ],
  },
];
