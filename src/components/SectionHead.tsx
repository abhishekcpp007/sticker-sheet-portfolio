interface SectionHeadProps {
  index: string;
  title: string;
  note?: string;
}

export function SectionHead({ index, title, note }: SectionHeadProps) {
  return (
    <div className="section__head">
      <div>
        <p className="kicker">{index}</p>
        <h2>{title}</h2>
      </div>
      {note && <p className="section__note">{note}</p>}
    </div>
  );
}
