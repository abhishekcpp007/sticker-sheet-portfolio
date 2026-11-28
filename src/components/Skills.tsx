import { SKILLS } from "../data/site";
import { SectionHead } from "./SectionHead";

export function Skills() {
  return (
    <section className="section" id="skills">
      <SectionHead index="04" title="Skills" />
      <div className="skills">
        {SKILLS.map((group) => (
          <div key={group.title} className="skillset">
            <h3>{group.title}</h3>
            <ul>
              {group.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
