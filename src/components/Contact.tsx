import { COPYRIGHT_YEAR, LINKS, LOCATION, OWNER } from "../data/site";

const FOOTER_LINKS = [
  { href: LINKS.github, label: "GitHub", profile: true },
  { href: LINKS.linkedin, label: "LinkedIn", profile: true },
  { href: LINKS.leetcode, label: "LeetCode", profile: true },
  { href: "#top", label: "Back to top", profile: false },
];

export function Contact() {
  return (
    <section className="contact" id="contact">
      <div className="contact__in">
        <h2>
          Let's make your evals hard to <span className="mark">cheat</span>.
        </h2>
        <p>
          I'm open to AI engineer, LLM evaluation, RL environment and Python
          backend roles. Remote, or with relocation.
        </p>
        <div className="actions">
          <a className="btn btn--yellow" href={LINKS.linkedin} rel="me">
            Message me on LinkedIn
          </a>
          <a className="btn btn--ghost" href={LINKS.github} rel="me">
            GitHub
          </a>
        </div>
        <footer className="foot">
          <p>{`© ${COPYRIGHT_YEAR} ${OWNER} · ${LOCATION}`}</p>
          <ul className="foot__links">
            {FOOTER_LINKS.map((link) => (
              <li key={link.label}>
                <a href={link.href} rel={link.profile ? "me" : undefined}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </footer>
      </div>
    </section>
  );
}
