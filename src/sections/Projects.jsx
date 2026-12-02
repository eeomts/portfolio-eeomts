import ProjectCard from '../components/ProjectCard.jsx';

export default function Projects({ projetos, onZoom }) {
  return (
    <>
      <div id="projetos" className="pf-container pf-block-head pf-block-head--projects">
        <h2 className="pf-heading">projetos/</h2>
        <p className="pf-note">O que construí no trabalho, na faculdade e por conta própria.</p>
      </div>
      <div className="pf-container pf-cards">
        {projetos.map((p) => (
          <ProjectCard key={p.id} projeto={p} onZoom={onZoom} />
        ))}
      </div>
    </>
  );
}
