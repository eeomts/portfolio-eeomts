import Label from './Label.jsx';
import TimelineRow from './TimelineRow.jsx';

export default function Timeline({ id, label, itens, stackBelow = false, first = false }) {
  return (
    <div id={id} className={first ? undefined : 'pf-timeline'}>
      <div className="pf-container pf-timeline__label">
        <Label>{label}</Label>
      </div>
      <div className={`pf-timeline__rows${stackBelow ? ' pf-stack-below' : ''}`}>
        {itens.map((e) => (
          <TimelineRow key={`${e.org}-${e.periodo}`} {...e} />
        ))}
      </div>
    </div>
  );
}
