import { aboutText } from "../data/site";

interface AboutProps {
  prCount: number;
  repoCount: number;
}

export function About({ prCount, repoCount }: AboutProps) {
  return (
    <section className="section about" id="about">
      <div className="card about__card">
        <h2 className="tag">About</h2>
        <p className="about__text">{aboutText(prCount, repoCount)}</p>
      </div>
    </section>
  );
}
