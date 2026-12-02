import Label from '../components/Label.jsx';
import Button from '../components/Button.jsx';
import ContactLink from '../components/ContactLink.jsx';
import { ArrowUp, Github, Instagram, Linkedin, Mail } from '../components/Icons.jsx';

export default function Contact({ contatos, perfil, redes }) {
  const ano = new Date().getFullYear();
  return (
    <section id="contato" className="pf-section pf-section--ghost">
      <p className="pf-ghost" aria-hidden="true">contato</p>
      <div className="pf-container pf-contact">
        <div className="pf-contact__list">
          {contatos.map((c) => (
            <ContactLink key={c.rotulo} {...c} />
          ))}
        </div>
        <div className="pf-contact__cta">
          <Label>vamos conversar</Label>
          <p className="pf-lead">
            Aberto a projetos, freelas e vagas em desenvolvimento back-end e full-stack. Respondo por email em até um dia útil.
          </p>
          <Button href={`mailto:${perfil.email}`} arrow>
            Mandar email
          </Button>
        </div>
      </div>

      <footer className="pf-footer-wrap">
        <div className="pf-container pf-footer">
          <div className="pf-footer__left">
            <span>© {ano} {perfil.nome}</span>
            <div className="pf-footer__social">
              <a href={redes.instagram} aria-label="Instagram"><Instagram /></a>
              <a href={redes.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><Linkedin /></a>
              <a href={redes.email} aria-label="Email"><Mail /></a>
              <a href={redes.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub"><Github /></a>
            </div>
          </div>
          <div className="pf-finale">
            <p className="pf-dev pf-dev--finale">obrigado</p>
          </div>
          <a href="#inicio" className="pf-footer__top">
            voltar ao topo <ArrowUp />
          </a>
        </div>
      </footer>
    </section>
  );
}
