import data from "../data/prs.json";

export const ALL_AREAS = "all";

export const AREAS = {
  env: "RL environments",
  pkg: "Packaging",
  test: "Testing",
  docs: "Docs",
  lib: "Libraries",
  ml: "ML libraries",
} as const;

export type Area = keyof typeof AREAS;
export type AreaFilter = Area | typeof ALL_AREAS;

export interface PullRequest {
  repo: string;
  path: string;
  number: number;
  area: Area;
  merged: string;
  fix: string;
}

export interface FixPart {
  text: string;
  code: boolean;
}

export const VISIBLE_WHEN_COLLAPSED = 8;

export const FILTER_LABELS: Record<AreaFilter, string> = {
  [ALL_AREAS]: "All",
  ...AREAS,
};

export const FILTERS = Object.keys(FILTER_LABELS) as AreaFilter[];

const GITHUB = "https://github.com";
const CODE_SPAN = /`([^`]+)`/;
const MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

export const prs = data as PullRequest[];

export function prUrl(pr: PullRequest): string {
  return `${GITHUB}/${pr.path}/pull/${pr.number}`;
}

export function prKey(pr: PullRequest): string {
  return `${pr.path}#${pr.number}`;
}

export function mergedLabel(isoDay: string): string {
  const [year, month, day] = isoDay.split("-").map(Number);
  return `${day} ${MONTHS[month - 1]} ${year}`;
}

export function fixParts(fix: string): FixPart[] {
  return fix
    .split(CODE_SPAN)
    .map((text, index) => ({ text, code: index % 2 === 1 }))
    .filter((part) => part.text !== "");
}

export function repoNames(list: PullRequest[]): string[] {
  return [...new Set(list.map((pr) => pr.repo))];
}

export function repoCount(list: PullRequest[]): number {
  return new Set(list.map((pr) => pr.path)).size;
}

export function areaCounts(list: PullRequest[]): Record<AreaFilter, number> {
  const counts = Object.fromEntries(
    FILTERS.map((filter) => [filter, 0]),
  ) as Record<AreaFilter, number>;
  for (const pr of list) {
    counts[pr.area] += 1;
    counts[ALL_AREAS] += 1;
  }
  return counts;
}

export function visibleRows(
  list: PullRequest[],
  area: AreaFilter,
  expanded: boolean,
): boolean[] {
  let matched = 0;
  return list.map((pr) => {
    const matches = area === ALL_AREAS || pr.area === area;
    const withinLimit =
      expanded || area !== ALL_AREAS || matched < VISIBLE_WHEN_COLLAPSED;
    if (matches) matched += 1;
    return matches && withinLimit;
  });
}
