import { useCallback, useState } from 'react';
import Nav from './sections/Nav.jsx';
import Hero from './sections/Hero.jsx';
import Tech from './sections/Tech.jsx';
import Trajetoria from './sections/Trajetoria.jsx';
import Projects from './sections/Projects.jsx';
import Contact from './sections/Contact.jsx';
import ImageModal from './components/ImageModal.jsx';
import {
  perfil, sumario, techs, skillGroups, skills, softSkills,
  experiencias, formacao, competicoes, projetos, contatos, redes,
} from './data.js';

export default function App() {
  const [aberto, setAberto] = useState(null);
  const fechar = useCallback(() => setAberto(null), []);

  return (
    <>
      <Nav nome={perfil.nome} />
      <main>
        <Hero perfil={perfil} sumario={sumario} />
        <Tech techs={techs} skillGroups={skillGroups} skills={skills} softSkills={softSkills} />
        <section className="pf-section pf-section--work">
          <Trajetoria experiencias={experiencias} formacao={formacao} competicoes={competicoes} />
          <Projects projetos={projetos} onZoom={setAberto} />
        </section>
        <Contact contatos={contatos} perfil={perfil} redes={redes} />
      </main>
      <ImageModal projeto={aberto} onClose={fechar} />
    </>
  );
}
