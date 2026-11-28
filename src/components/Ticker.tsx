const LABEL = "Open source projects that merged my fixes";

interface GroupProps {
  repos: string[];
  decorative?: boolean;
}

function Group({ repos, decorative = false }: GroupProps) {
  return (
    <ul
      className="ticker__group"
      aria-hidden={decorative || undefined}
      aria-label={decorative ? undefined : LABEL}
    >
      <li className="ticker__label">Merged into</li>
      {repos.map((repo) => (
        <li key={repo}>{repo}</li>
      ))}
    </ul>
  );
}

export function Ticker({ repos }: { repos: string[] }) {
  return (
    <div className="ticker">
      <div className="ticker__track">
        <Group repos={repos} />
        <Group repos={repos} decorative />
      </div>
    </div>
  );
}
