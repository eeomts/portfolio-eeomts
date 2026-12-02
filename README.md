# Portfólio — Mateus Moreira

Portfólio pessoal em React (Vite), página única. Visual preto, cinza e vidro: topo dividido 40/60 com foto e "developer" em Ballet, tecnologias, trajetória (experiências, formação, competições), projetos com modal de imagens e contato.

## Rodar

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # gera dist/ para publicar
npm run preview  # serve o build localmente
```

## Onde editar

| O quê | Onde |
| --- | --- |
| Textos, skills, trajetória, projetos, contatos, redes | `src/data.js` |
| Foto do topo | `public/foto.jpg` |
| Capas dos projetos (16:10) | `public/projetos/*.jpg` |
| Imagens do modal (originais) | `public/projetos/full/*.png` |
| Ícones das tecnologias | `public/tech/*.svg` |
| Cores, fontes, espaçamentos | `src/styles/tokens.css` |
| Layout e celular | `src/styles/sections.css` |

Para trocar o link do Instagram, edite `redes.instagram` em `src/data.js`.

## Estrutura

```
src/
  data.js                conteúdo
  App.jsx                ordem das seções + estado do modal
  sections/              Nav, Hero, Tech, Trajetoria, Projects, Contact (com rodapé)
  components/            Label, Button, SkillGroup, TimelineRow, Timeline, ProjectCard, ContactLink, ImageModal, Icons
  styles/                tokens.css, global.css, components.css, sections.css
public/                  foto, capas e originais dos projetos, ícones, favicon
```

## Créditos

- Fontes: Inter Tight, JetBrains Mono e Ballet (via @fontsource, SIL OFL).
- Ícones de tecnologias: Simple Icons (CC0); ícones de interface no estilo Lucide (ISC).
