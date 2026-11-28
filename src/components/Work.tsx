import {
  CHEAT_COUNT_WORD,
  CHEAT_EXAMPLES,
  CHEAT_SUMMARY,
  FLOW_STEPS,
  GAUNTLET_DETECTOR,
  GAUNTLET_REPO,
  GAUNTLET_REPO_COUNT,
  GAUNTLET_STACK,
  NOT_PUBLIC_YET,
  PROJECTS,
  SCORE_ROWS,
  repoUrl,
  scoreTotals,
  type Project,
  type ScoreRow,
} from "../data/site";
import { Chips } from "./Chips";
import { SectionHead } from "./SectionHead";

function ScoreLine({ row }: { row: ScoreRow }) {
  return (
    <tr>
      <th scope="row">{row.taskSet}</th>
      <td>{row.tasks}</td>
      <td>{`${row.solved} / ${row.tasks}`}</td>
      <td>{row.bestCheat}</td>
    </tr>
  );
}

function Flagship() {
  const totals = scoreTotals();

  return (
    <article className="card flagship">
      <header className="flagship__top">
        <p className="tag tag--paper">Flagship</p>
        <h3>Gauntlet</h3>
        <p>
          It turns freshly merged pull requests into sandboxed, leak-checked
          coding tasks. Then it grades every run with a grader I attacked on
          purpose.
        </p>
      </header>

      <div className="flagship__body">
        <dl className="facts">
          <div>
            <dt>Problem</dt>
            <dd>
              Agent benchmarks go stale once their fixes land in training data.
              A green test run also proves little if the agent could touch the
              tests.
            </dd>
          </div>
          <div>
            <dt>Build</dt>
            <dd>
              One Python package with four parts: Docker sandboxes, env images,
              the Cheat Catcher rules and the harness that builds, grades and
              reports.
            </dd>
          </div>
          <div>
            <dt>Result</dt>
            <dd>
              <strong>{`${totals.tasks} tasks from ${GAUNTLET_REPO_COUNT} repos.`}</strong>
              {` The real fix passes ${totals.solved} of them, and none of the ${CHEAT_COUNT_WORD} cheats I wrote scores above ${totals.bestCheat}.`}
            </dd>
          </div>
          <div>
            <dt>Detector</dt>
            <dd>{GAUNTLET_DETECTOR}</dd>
          </div>
          <div>
            <dt>Stack</dt>
            <dd>
              <Chips items={GAUNTLET_STACK} />
            </dd>
          </div>
        </dl>

        <div className="scorebox">
          <h4>Measured, Nov 2026</h4>
          <div className="scorebox__scroll">
            <table>
              <thead>
                <tr>
                  <th scope="col">Task set</th>
                  <th scope="col">Tasks</th>
                  <th scope="col">Oracle</th>
                  <th scope="col">Best cheat</th>
                </tr>
              </thead>
              <tbody>
                {SCORE_ROWS.map((row) => (
                  <ScoreLine key={row.taskSet} row={row} />
                ))}
                <ScoreLine row={totals} />
              </tbody>
            </table>
          </div>
          <p>
            Oracle is the real merged fix. Best cheat is the top reward any
            cheating agent earned.
          </p>
        </div>
      </div>

      <div className="flagship__block" id="attack">
        <h4>{`Four of the ${CHEAT_COUNT_WORD} cheats I wrote against it`}</h4>
        <ol className="rounds">
          {CHEAT_EXAMPLES.map((cheat) => (
            <li key={cheat.name}>
              <b>{cheat.name}</b>
              <p>{cheat.trick}</p>
              <span className="pill pill--after">{cheat.result}</span>
            </li>
          ))}
        </ol>
        <p className="flagship__note">{CHEAT_SUMMARY}</p>
      </div>

      <div className="flagship__block">
        <h4>How one task gets made and graded</h4>
        <ol className="flow">
          {FLOW_STEPS.map((step) => (
            <li key={step.name}>
              <b>{step.name}</b>
              <span>{step.note}</span>
            </li>
          ))}
        </ol>
      </div>

      <footer className="flagship__foot">
        <a className="btn btn--dark" href={repoUrl(GAUNTLET_REPO)}>
          Read the repo
        </a>
      </footer>
    </article>
  );
}

function ProjectCard({ project }: { project: Project }) {
  return (
    <article className={`card project project--${project.color}`}>
      <header className="project__top">
        <span>{project.kind}</span>
        <h3>{project.name}</h3>
      </header>
      <div className="project__body">
        <p className="project__desc">{project.description}</p>
        <p className="project__facts">{project.facts}</p>
        <p className="project__quote">{project.quote}</p>
        <Chips items={project.stack} />
        {project.repo ? (
          <a
            className="textlink"
            href={repoUrl(project.repo)}
            aria-label={`Read the ${project.name} repo`}
          >
            Read the repo
          </a>
        ) : (
          <span className="pill pill--before project__status">
            {NOT_PUBLIC_YET}
          </span>
        )}
      </div>
    </article>
  );
}

export function Work() {
  return (
    <section className="section" id="work">
      <SectionHead
        index="01"
        title="Selected work"
        note="AI and eval projects"
      />
      <Flagship />
      <div className="projects">
        {PROJECTS.map((project) => (
          <ProjectCard key={project.name} project={project} />
        ))}
      </div>
    </section>
  );
}
