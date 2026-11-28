import { useState } from "react";
import {
  ALL_AREAS,
  FILTERS,
  FILTER_LABELS,
  VISIBLE_WHEN_COLLAPSED,
  areaCounts,
  fixParts,
  mergedLabel,
  prKey,
  prUrl,
  repoCount,
  visibleRows,
  type AreaFilter,
  type PullRequest,
} from "../lib/prs";
import { OPEN_SOURCE_LEDE } from "../data/site";
import { SectionHead } from "./SectionHead";

function FixText({ fix }: { fix: string }) {
  return (
    <p className="pr__fix">
      {fixParts(fix).map((part, index) =>
        part.code ? <code key={index}>{part.text}</code> : part.text,
      )}
    </p>
  );
}

export function OpenSource({ prs }: { prs: PullRequest[] }) {
  const [area, setArea] = useState<AreaFilter>(ALL_AREAS);
  const [expanded, setExpanded] = useState(false);

  const counts = areaCounts(prs);
  const visible = visibleRows(prs, area, expanded);
  const canExpand = area === ALL_AREAS && prs.length > VISIBLE_WHEN_COLLAPSED;

  return (
    <section className="section" id="open-source">
      <SectionHead
        index="02"
        title="Open source"
        note={`${prs.length} merged · ${repoCount(prs)} repos`}
      />
      <p className="section__lede">{OPEN_SOURCE_LEDE}</p>

      <div
        className="filters"
        role="group"
        aria-label="Filter merged pull requests by area"
      >
        {FILTERS.filter((filter) => counts[filter] > 0).map((filter) => (
          <button
            key={filter}
            className="filter"
            type="button"
            aria-pressed={filter === area}
            onClick={() => setArea(filter)}
          >
            {FILTER_LABELS[filter]} <span>{counts[filter]}</span>
          </button>
        ))}
      </div>

      <ol className="card prs">
        {prs.map((pr, index) => (
          <li key={prKey(pr)} className="pr" hidden={!visible[index]}>
            <div className="pr__repo">
              <span>{pr.repo}</span>
              <a href={prUrl(pr)}>{`#${pr.number}`}</a>
            </div>
            <FixText fix={pr.fix} />
            <time className="pr__date" dateTime={pr.merged}>
              {mergedLabel(pr.merged)}
            </time>
          </li>
        ))}
      </ol>

      {canExpand && (
        <button
          className="btn more"
          type="button"
          aria-expanded={expanded}
          onClick={() => setExpanded((current) => !current)}
        >
          {expanded ? "Show fewer" : `Show all ${prs.length}`}
        </button>
      )}
    </section>
  );
}
