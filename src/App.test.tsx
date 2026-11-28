import { renderToString } from "react-dom/server";
import { expect, test } from "vitest";
import App from "./App";
import { JOBS, NOT_PUBLIC_YET, PROJECTS, aboutText } from "./data/site";
import { prUrl, prs, repoCount } from "./lib/prs";

const page = renderToString(<App />);

const occurrences = (text: string) => page.split(text).length - 1;

test("the prerendered page holds every pull request once", () => {
  for (const pr of prs) {
    expect(occurrences(`href="${prUrl(pr)}"`), prUrl(pr)).toBe(1);
  }
});

test("the hero counts come from the data", () => {
  expect(page).toContain(
    `<b>${prs.length}</b><span>merged pull requests</span>`,
  );
  expect(page).toContain(
    `<b>${repoCount(prs)}</b><span>open source repos</span>`,
  );
});

test("the about text carries the live counts", () => {
  const about = aboutText(prs.length, repoCount(prs));
  expect(about).toContain(
    `${prs.length} of my pull requests are merged in ${repoCount(prs)} open source projects`,
  );
  expect(page).toContain(about.replaceAll("'", "&#x27;"));
});

test("every project card links to its repo", () => {
  for (const project of PROJECTS.filter((entry) => entry.repo)) {
    expect(page).toContain(`aria-label="Read the ${project.name} repo"`);
  }
});

test("every job point from the resume is on the page", () => {
  for (const job of JOBS) {
    for (const point of job.points) {
      expect(page).toContain(`<dt>${point.label}</dt>`);
    }
  }
});

test("a project without a repo is marked as not public", () => {
  const unpublished = PROJECTS.filter((project) => !project.repo);
  expect(occurrences(NOT_PUBLIC_YET)).toBe(unpublished.length);
});
