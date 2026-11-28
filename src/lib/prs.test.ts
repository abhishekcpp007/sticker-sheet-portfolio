import { describe, expect, test } from "vitest";
import {
  ALL_AREAS,
  AREAS,
  VISIBLE_WHEN_COLLAPSED,
  areaCounts,
  fixParts,
  mergedLabel,
  prKey,
  prUrl,
  prs,
  repoCount,
  repoNames,
  visibleRows,
  type Area,
  type PullRequest,
} from "./prs";

const SAMPLE: PullRequest = {
  repo: "demo",
  path: "owner/demo",
  number: 7,
  area: "lib",
  merged: "2026-11-02",
  fix: "`a<b>` broke on `\\x00` & more",
};

const ISO_DAY = /^\d{4}-\d{2}-\d{2}$/;

describe("fixParts", () => {
  test("splits code spans from plain text", () => {
    expect(fixParts("left `x` right")).toEqual([
      { text: "left ", code: false },
      { text: "x", code: true },
      { text: " right", code: false },
    ]);
  });

  test("keeps markup and backslashes as text", () => {
    expect(fixParts(SAMPLE.fix)).toEqual([
      { text: "a<b>", code: true },
      { text: " broke on ", code: false },
      { text: "\\x00", code: true },
      { text: " & more", code: false },
    ]);
  });
});

describe("pull request helpers", () => {
  test("builds the pull request link", () => {
    expect(prUrl(SAMPLE)).toBe("https://github.com/owner/demo/pull/7");
  });

  test("writes the merge date without a time zone", () => {
    expect(mergedLabel(SAMPLE.merged)).toBe("2 Nov 2026");
  });
});

describe("visibleRows", () => {
  test("shows only the first rows until expanded", () => {
    const collapsed = visibleRows(prs, ALL_AREAS, false);
    expect(collapsed.filter(Boolean)).toHaveLength(VISIBLE_WHEN_COLLAPSED);
    expect(visibleRows(prs, ALL_AREAS, true).every(Boolean)).toBe(true);
  });

  test("shows every match for one area", () => {
    const area = "pkg";
    const visible = visibleRows(prs, area, false);
    expect(visible.filter(Boolean)).toHaveLength(areaCounts(prs)[area]);
    prs.forEach((pr, index) => {
      expect(visible[index]).toBe(pr.area === area);
    });
  });
});

describe("pull request data", () => {
  test("lists every pull request once", () => {
    const keys = prs.map(prKey);
    expect(new Set(keys).size).toBe(keys.length);
  });

  test("uses known areas and ISO merge dates", () => {
    for (const pr of prs) {
      expect(Object.keys(AREAS)).toContain(pr.area);
      expect(pr.merged).toMatch(ISO_DAY);
    }
  });

  test("area counts add up to the total", () => {
    const counts = areaCounts(prs);
    const perArea = (Object.keys(AREAS) as Area[]).map((area) => counts[area]);
    expect(perArea.reduce((sum, count) => sum + count, 0)).toBe(prs.length);
    expect(counts[ALL_AREAS]).toBe(prs.length);
  });

  test("counts each repo once", () => {
    expect(repoCount(prs)).toBe(repoNames(prs).length);
  });
});
