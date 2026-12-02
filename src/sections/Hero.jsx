import Label from '../components/Label.jsx';
import { ArrowUpRight } from '../components/Icons.jsx';

export default function Hero({ perfil, sumario }) {
  return (
    <section id="inicio" className="pf-hero-split">
      <div className="pf-hero-bg" aria-hidden="true">
        <span className="pf-hero-meta pf-hero-meta--tl">portfólio/</span>
        <span className="pf-hero-meta pf-hero-meta--tr">atualizado {perfil.atualizado}</span>
        <span className="pf-hero-meta pf-hero-meta--br">{perfil.stackResumo}</span>
      </div>

      <div className="pf-hl-top">
        <div className="pf-photo-card">
          <img src={perfil.foto} alt={perfil.fotoAlt} />
          <div className="pf-photo-card__fade" aria-hidden="true" />
          <div className="pf-photo-card__line pf-photo-card__line--top" aria-hidden="true" />
          <div className="pf-photo-card__line pf-photo-card__line--bottom" aria-hidden="true" />
          <div className="pf-photo-card__line pf-photo-card__line--right" aria-hidden="true" />
          <p className="pf-card-tag">{perfil.tagCard}</p>
        </div>
        <div className="pf-hero-name pf-hide-sm">
          <Label>nome</Label>
          <p className="pf-hero-name__name">{perfil.nome}</p>
          <p className="pf-hero-name__role">{perfil.cargo}</p>
        </div>
      </div>

      <div className="pf-hr-top">
        <div className="pf-dev-zone">
          <p className="pf-dev pf-dev--hero" aria-hidden="true">developer</p>
          <h1 className="pf-hero-title">
            {perfil.nome}
            <span className="pf-cursor" aria-hidden="true" />
          </h1>
        </div>
      </div>

      <div className="pf-hl-bottom">
        <nav aria-label="Sumário" className="pf-summary">
          <div className="pf-summary__label">
            <Label>sumário</Label>
          </div>
          {sumario.map((item, i) => (
            <a key={item.href} href={item.href} className="pf-summary__item">
              <span className="pf-summary__num">{String(i + 1).padStart(2, '0')}</span>
              <span className="pf-summary__text">{item.label}</span>
              <ArrowUpRight />
            </a>
          ))}
          <p className="pf-summary__place">{perfil.localizacao}</p>
        </nav>
      </div>

      <div className="pf-hr-bottom">
        <p className="pf-hero-desc">{perfil.apresentacao}</p>
      </div>
    </section>
  );
}
