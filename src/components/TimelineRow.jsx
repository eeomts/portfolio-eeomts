export default function TimelineRow({ periodo, duracao, org, cargo, stack, atual = false }) {
  return (
    <div className={`mm-row${atual ? ' mm-row--active' : ''}`}>
      <div className="mm-row__when">
        <span className="mm-row__period">{periodo}</span>
        {duracao && <span className="mm-row__duration">{duracao}</span>}
      </div>
      <div className="mm-row__org">{org}</div>
      <div className="mm-row__role">
        <span>{cargo}</span>
        {stack && <span className="mm-row__stack">{stack}</span>}
      </div>
    </div>
  );
}
