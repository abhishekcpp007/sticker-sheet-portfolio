import { About } from "./components/About";
import { Contact } from "./components/Contact";
import { Experience } from "./components/Experience";
import { Hero } from "./components/Hero";
import { Nav } from "./components/Nav";
import { OpenSource } from "./components/OpenSource";
import { Skills } from "./components/Skills";
import { Ticker } from "./components/Ticker";
import { Work } from "./components/Work";
import { scoreTotals } from "./data/site";
import { prs, repoCount, repoNames } from "./lib/prs";

export default function App() {
  const totals = scoreTotals();

  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Nav />
      <main id="main">
        <Hero
          prCount={prs.length}
          repoCount={repoCount(prs)}
          taskCount={totals.tasks}
          bestCheat={totals.bestCheat}
        />
        <Ticker repos={repoNames(prs)} />
        <About prCount={prs.length} repoCount={repoCount(prs)} />
        <Work />
        <OpenSource prs={prs} />
        <Experience />
        <Skills />
        <Contact />
      </main>
    </>
  );
}
