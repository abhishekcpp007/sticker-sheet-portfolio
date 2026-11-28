import {
  CHEAT_COUNT_WORD,
  ENVS_AT_WORK,
  LINKS,
  LOCATION,
  ROLE,
} from "../data/site";

interface HeroProps {
  prCount: number;
  repoCount: number;
  taskCount: number;
  bestCheat: number;
}

export function Hero({ prCount, repoCount, taskCount, bestCheat }: HeroProps) {
  const stickers = [
    {
      color: "yellow",
      href: "#open-source",
      value: prCount,
      label: "merged pull requests",
    },
    {
      color: "blue",
      href: "#work",
      value: taskCount,
      label: "coding tasks in Gauntlet",
    },
    {
      color: "pink",
      href: "#attack",
      value: bestCheat,
      label: `reward for my ${CHEAT_COUNT_WORD} cheats`,
    },
    {
      color: "green",
      href: "#open-source",
      value: repoCount,
      label: "open source repos",
    },
    {
      color: "round",
      href: "#experience",
      value: ENVS_AT_WORK,
      label: "envs shipped at work",
    },
  ];

  return (
    <section className="hero" id="top">
      <div className="hero__text">
        <p className="tag">{`${ROLE} · ${LOCATION}`}</p>
        <h1>
          I build the environments AI agents get graded in. Then I try to{" "}
          <span className="mark">cheat</span> them.
        </h1>
        <p className="lede">
          I turn real merged GitHub pull requests into reproducible Docker tasks
          with hidden tests. Then I check that agents solve them and don't game
          the grader.
        </p>
        <div className="actions">
          <a className="btn btn--dark" href="#work">
            See the work
          </a>
          <a className="btn" href={LINKS.github} rel="me">
            GitHub
          </a>
          <a className="btn" href={LINKS.linkedin} rel="me">
            LinkedIn
          </a>
          <a className="btn" href={LINKS.leetcode} rel="me">
            LeetCode
          </a>
        </div>
      </div>
      <div className="stickers">
        {stickers.map((sticker) => (
          <a
            key={sticker.label}
            className={`sticker sticker--${sticker.color}`}
            href={sticker.href}
          >
            <b>{sticker.value}</b>
            <span>{sticker.label}</span>
          </a>
        ))}
      </div>
    </section>
  );
}
