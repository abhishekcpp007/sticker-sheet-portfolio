// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, test } from "vitest";
import {
  AREAS,
  VISIBLE_WHEN_COLLAPSED,
  areaCounts,
  prs,
  type Area,
} from "../lib/prs";
import { OpenSource } from "./OpenSource";

const AREA: Area = "pkg";

const shownRows = () => screen.getAllByRole("listitem");
const filterButton = (label: string) =>
  screen.getByRole("button", { name: new RegExp(`^${label}`) });

afterEach(cleanup);

test("shows the first rows, then all of them on request", () => {
  render(<OpenSource prs={prs} />);
  expect(shownRows()).toHaveLength(VISIBLE_WHEN_COLLAPSED);

  fireEvent.click(screen.getByRole("button", { name: /^Show all/ }));
  expect(shownRows()).toHaveLength(prs.length);

  fireEvent.click(screen.getByRole("button", { name: "Show fewer" }));
  expect(shownRows()).toHaveLength(VISIBLE_WHEN_COLLAPSED);
});

test("filters the list by area", () => {
  render(<OpenSource prs={prs} />);

  fireEvent.click(filterButton(AREAS[AREA]));

  expect(shownRows()).toHaveLength(areaCounts(prs)[AREA]);
  expect(filterButton(AREAS[AREA]).getAttribute("aria-pressed")).toBe("true");
  expect(screen.queryByRole("button", { name: /^Show all/ })).toBeNull();
});
