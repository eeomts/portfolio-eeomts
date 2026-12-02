import Timeline from '../components/Timeline.jsx';

export default function Trajetoria({ experiencias, formacao, competicoes }) {
  return (
    <>
      <div id="trajetoria" className="pf-container pf-block-head">
        <h2 className="pf-heading">trajetória/</h2>
        <p className="pf-note">Onde trabalhei, onde estudei e onde competi.</p>
      </div>
      <Timeline id="experiencias" label="experiências" itens={experiencias} first />
      <Timeline id="formacao" label="formação" itens={formacao} />
      <Timeline id="competicoes" label="competições" itens={competicoes} stackBelow />
    </>
  );
}
