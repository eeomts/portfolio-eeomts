import Label from '../components/Label.jsx';
import SkillGroup from '../components/SkillGroup.jsx';

export default function Tech({ techs, skillGroups, skills, softSkills }) {
  return (
    <section id="tecnologias" className="pf-section pf-section--ghost">
      <p className="pf-ghost pf-tech-ghost" aria-hidden="true">tecnologias</p>
      <div className="pf-container pf-split pf-tech-split">
        <div>
          <h2 className="pf-heading pf-hide-sm">tecnologias/</h2>
          <p className="pf-note">
            Linguagens, ferramentas e skills com que trabalho no dia a dia, <em>do legado ao moderno</em>.
          </p>
          <ul className="pf-tech-icons">
            {techs.map((t) => (
              <li key={t.nome}>
                <img src={t.src} alt="" width="14" height="14" />
                {t.nome}
              </li>
            ))}
          </ul>
        </div>
        <div className="pf-grid-2">
          {skillGroups.map((g) => (
            <SkillGroup key={g.titulo} title={g.titulo} items={g.itens} highlight={g.destaque} />
          ))}
        </div>
      </div>
      <div className="pf-container pf-split pf-skills-line">
        <Label>skills</Label>
        <p className="pf-lead">{skills}</p>
      </div>
      <div className="pf-container pf-split pf-skills-line pf-skills-line--tight">
        <Label>soft skills</Label>
        <p className="pf-lead">{softSkills}</p>
      </div>
    </section>
  );
}
