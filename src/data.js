// Todo o conteúdo do portfólio fica aqui. Os componentes só leem este arquivo.

export const perfil = {
  nome: 'mateus moreira',
  cargo: 'desenvolvedor php / full-stack',
  tagCard: 'dev php\nfull-stack',
  apresentacao:
    'Construo sistemas, APIs e integrações em PHP. Atualmente atuo como desenvolvedor júnior e dou manutenção em sistemas legados, desenvolvo aplicações mobile e estou graduando em Sistemas de Informação pela UFU.',
  foto: '/foto.jpg',
  fotoAlt: 'Mateus Moreira sorrindo, de boné claro e moletom escuro com capuz',
  localizacao: 'Uberlândia, MG — Brasil',
  atualizado: 'dez. 2026',
  stackResumo: 'php · laravel · react',
  email: 'contato@mateusmoreira.dev',
};

export const sumario = [
  { href: '#tecnologias', label: 'tecnologias' },
  { href: '#trajetoria', label: 'trajetória' },
  { href: '#projetos', label: 'projetos' },
  { href: '#contato', label: 'contato' },
];

// Ícones em public/tech/
export const techs = [
  ['PHP', 'php'], ['Laravel', 'laravel'], ['CakePHP', 'cakephp'], ['JavaScript', 'javascript'],
  ['TypeScript', 'typescript'], ['Java', 'java'], ['Spring Boot', 'springboot'], ['Python', 'python'],
  ['FastAPI', 'fastapi'], ['React', 'react'], ['React Native', 'reactnative'], ['Alpine.js', 'alpinedotjs'],
  ['jQuery', 'jquery'], ['HTML', 'html5'], ['CSS', 'css'], ['Tailwind CSS', 'tailwindcss'],
  ['Bootstrap', 'bootstrap'], ['Vite', 'vite'], ['npm', 'npm'], ['PostgreSQL', 'postgresql'],
  ['MySQL', 'mysql'], ['MariaDB', 'mariadb'], ['Firebase', 'firebase'], ['Android', 'android'],
  ['iOS', 'ios'], ['Expo', 'expo'], ['Docker', 'docker'], ['Nginx', 'nginx'], ['Apache', 'apache'],
  ['Linux', 'linux'], ['Git', 'git'], ['GitHub', 'github'], ['Postman', 'postman'], ['VS Code', 'vscode'],
  ['PhpStorm', 'phpstorm'], ['IntelliJ IDEA', 'intellij'], ['Gemini', 'googlegemini'], ['Claude', 'claude'],
].map(([nome, arquivo]) => ({ nome, src: `/tech/${arquivo}.svg` }));

export const skillGroups = [
  { titulo: 'Back-end', destaque: true, itens: ['PHP 8 (Laravel, CakePHP 2)', 'PHP 5.6 legado', 'TypeScript', 'Python (FastAPI)', 'Java (Spring Boot)', 'APIs REST'] },
  { titulo: 'Front-end', itens: ['JavaScript (React, Alpine.js, jQuery)', 'TypeScript', 'HTML', 'CSS (Bootstrap)'] },
  { titulo: 'Mobile', itens: ['React Native', 'Expo EAS', 'Android', 'iOS', 'Firebase Cloud Messaging', 'Google Play'] },
  { titulo: 'Banco de dados', itens: ['MariaDB', 'MySQL', 'PostgreSQL'] },
  { titulo: 'Infra', itens: ['Docker', 'Nginx', 'Apache', 'Linux', 'VPS', 'DNS'] },
  { titulo: 'Ferramentas', itens: ['Git', 'GitHub', 'Postman', 'VS Code', 'JetBrains IDEs (PhpStorm, IntelliJ IDEA)', 'WSL', 'Claude Code'] },
];

export const skills =
  'Manutenção de sistemas legados · integração de LLM · criação de MCPs · criação de agents · desenvolvimento web e mobile · arquitetura de software multi-tenancy · SOLID · integração de APIs e ERPs · migração de sistemas legados.';

export const softSkills =
  'Inglês avançado (C1) · comunicação com clientes: atendo e treino clientes diretamente, traduzindo o técnico para o negócio.';

// A linha com atual: true aparece invertida (branca).
export const experiencias = [
  { periodo: 'jan 2026 — atual', duracao: 'desenvolvedor júnior', org: 'Openhaus', cargo: 'Desenvolvimento full-stack web e mobile', stack: 'projetos: hipercheck (app mobile e sistema web), netflex (manutenção e atualização)', atual: true },
  { periodo: 'mai 2025 — out 2025', duracao: 'trainee · 6 meses', org: 'Openhaus', cargo: 'Web full-stack e manutenção de banco de dados', stack: 'projetos: contratafashion, netflex' },
];

export const formacao = [
  { periodo: 'out 2025 — atual', duracao: 'graduação', org: 'UFU', cargo: 'Sistemas de Informação' },
  { periodo: 'jun 2022 — dez 2025', duracao: 'idioma', org: 'Academia de Línguas', cargo: 'Formação em língua inglesa', stack: 'nível C1' },
];

export const competicoes = [
  { periodo: 'nov 2026', duracao: 'hackathon', org: 'NASA Space Apps · Uberlândia', cargo: 'Web full-stack', stack: 'Python, LLM, RAG, banco de dados relacional e vetorial, React e API REST' },
];

export const projetos = [
  {
    id: 'rosi',
    titulo: 'Rosi Controla',
    tipo: 'projeto próprio',
    descricao: 'Sistema web de gestão de produtos, estoque e vendas para revendedoras, construído com framework próprio.',
    stack: ['PHP', 'Alpine.js', 'Bootstrap'],
    repo: 'https://github.com/eeomts/rosiControla',
    capa: '/projetos/rosi.jpg',
    capaAlt: 'Tela inicial do Rosi Controla com resumo de vendas, estoque e pedidos',
    imagens: [{ src: '/projetos/full/rosi.png', alt: 'Tela inicial do Rosi Controla' }],
  },
  {
    id: 'fieldshift',
    titulo: 'FieldShift',
    tipo: 'hackathon nasa space apps',
    descricao: 'Aplicação web full-stack criada no hackathon NASA Space Apps Challenge em Uberlândia (nov 2026), com LLM e RAG sobre bancos de dados relacional e vetorial.',
    stack: ['Python', 'LLM', 'RAG', 'React', 'API REST', 'banco relacional e vetorial'],
    repo: 'https://github.com/eeomts/FieldShift-NasaSpaceApps-Hackathon',
    capa: '/projetos/fieldshift.jpg',
    capaAlt: 'Dashboard do FieldShift (AgroAI) com alerta de chuva e previsão de 7 dias',
    imagens: [{ src: '/projetos/full/fieldshift.png', alt: 'Dashboard do FieldShift' }],
  },
  {
    id: 'hipercheck',
    titulo: 'Hipercheck',
    tipo: 'app nativo + sistema web',
    descricao: 'App nativo em React Native com notificações push e deep link, publicado no Google Play. Também faço a manutenção constante do sistema web.',
    stack: ['React Native', 'CakePHP 2', 'Firebase'],
    capa: '/projetos/hipercheck.jpg',
    capaAlt: 'Dashboard do sistema web Hipercheck e a tela de login, lado a lado',
    imagens: [
      { src: '/projetos/full/hipercheck-1.png', alt: 'Dashboard do sistema web Hipercheck' },
      { src: '/projetos/full/hipercheck-2.png', alt: 'Tela de login do Hipercheck' },
    ],
  },
  {
    id: 'netflex',
    titulo: 'Netflex',
    tipo: 'manutenção constante',
    descricao: 'Sistema SaaS modular em produção, usado por milhares de clientes. Faço manutenção constante: correções, novas funcionalidades e evolução dos módulos.',
    stack: ['PHP', 'MariaDB', 'jQuery'],
    capa: '/projetos/netflex.jpg',
    capaAlt: 'Gráficos de processos do Netflex e a tela de login, lado a lado',
    imagens: [
      { src: '/projetos/full/netflex-1.png', alt: 'Gráficos de processos do Netflex' },
      { src: '/projetos/full/netflex-2.png', alt: 'Tela de login do Netflex' },
    ],
  },
];

export const contatos = [
  { rotulo: 'email', valor: 'contato@mateusmoreira.dev', href: 'mailto:contato@mateusmoreira.dev' },
  { rotulo: 'github', valor: 'github.com/eeomts', href: 'https://github.com/eeomts', externo: true },
  { rotulo: 'linkedin', valor: 'in/mateus-moreira', href: 'https://www.linkedin.com/in/mateus-moreira-603286363/', externo: true },
  { rotulo: 'site', valor: 'mateusmoreira.dev', href: 'https://mateusmoreira.dev', externo: true },
];

export const redes = {
  instagram: '#contato', // troque pelo link do seu Instagram
  linkedin: 'https://www.linkedin.com/in/mateus-moreira-603286363/',
  email: 'mailto:contato@mateusmoreira.dev',
  github: 'https://github.com/eeomts',
};
