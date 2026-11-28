import { EDUCATION, JOBS, type Job } from "../data/site";
import { Chips } from "./Chips";
import { SectionHead } from "./SectionHead";

function JobCard({ job }: { job: Job }) {
  const employer = job.via ? `${job.company} (${job.via})` : job.company;

  return (
    <article className="card job">
      <div className="job__head">
        <p className="job__dates">{job.dates}</p>
        <h3>{job.role}</h3>
        <p className="job__where">{`${employer} · ${job.location}`}</p>
        <Chips items={job.stack} />
        {job.stats && (
          <ul className="job__stats">
            {job.stats.map((stat) => (
              <li key={stat.label}>
                <b>{stat.value}</b>
                <span>{stat.label}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
      <dl className="points">
        {job.points.map((point) => (
          <div key={point.label}>
            <dt>{point.label}</dt>
            <dd>{point.text}</dd>
          </div>
        ))}
      </dl>
    </article>
  );
}

function EducationCard() {
  return (
    <article className="card edu">
      <p className="job__dates">{EDUCATION.dates}</p>
      <div>
        <h3>{EDUCATION.degree}</h3>
        <p>{`${EDUCATION.school} · ${EDUCATION.location}`}</p>
      </div>
    </article>
  );
}

export function Experience() {
  return (
    <section className="section" id="experience">
      <SectionHead index="03" title="Experience" />
      <div className="jobs">
        {JOBS.map((job) => (
          <JobCard key={job.company} job={job} />
        ))}
        <EducationCard />
      </div>
    </section>
  );
}
