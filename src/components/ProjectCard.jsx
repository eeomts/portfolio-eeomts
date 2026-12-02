import Button from './Button.jsx';
import Label from './Label.jsx';
import { Maximize } from './Icons.jsx';

export default function ProjectCard({ projeto, onZoom }) {
  const { titulo, tipo, descricao, stack = [], capa, capaAlt, link, repo } = projeto;
  return (
    <article className="mm-card">
      <div className="pf-card-media">
        <img className="mm-card__img" src={capa} alt={capaAlt} loading="lazy" />
        <button type="button" className="pf-zoom" aria-label={`Ampliar imagens de ${titulo}`} onClick={() => onZoom(projeto)}>
          <span className="pf-zoom__badge">
            <Maximize />
            ampliar
          </span>
        </button>
      </div>
      <div className="mm-card__body">
        {tipo && <Label slash={false}>{tipo}</Label>}
        <h3 className="mm-card__title">{titulo}</h3>
        <p className="mm-card__desc">{descricao}</p>
        {stack.length > 0 && <p className="mm-card__tags">{stack.join(' / ')}</p>}
        {(link || repo) && (
          <div className="mm-card__actions">
            {link && (
              <Button href={link} external arrow>
                Ver projeto
              </Button>
            )}
            {repo && (
              <Button href={repo} external variant={link ? 'outline' : 'solid'} arrow={!link}>
                Código
              </Button>
            )}
          </div>
        )}
      </div>
    </article>
  );
}
