import { NAV_SECTIONS, OWNER } from "../data/site";

export function Nav() {
  return (
    <header className="nav-wrap">
      <div className="nav">
        <a className="brand" href="#top">
          {OWNER}
        </a>
        <nav aria-label="Sections">
          <ul className="nav__links">
            {NAV_SECTIONS.map((section) => (
              <li key={section.href}>
                <a href={section.href}>{section.label}</a>
              </li>
            ))}
          </ul>
        </nav>
        <a className="btn btn--dark btn--small" href="#contact">
          Contact
        </a>
      </div>
    </header>
  );
}
