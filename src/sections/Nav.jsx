const links = [
  { href: '#inicio', label: 'início' },
  { href: '#tecnologias', label: 'tecnologias' },
  { href: '#projetos', label: 'projetos' },
  { href: '#contato', label: 'contato' },
];

export default function Nav({ nome }) {
  return (
    <header className="nav">
      <div className="pf-container nav__inner">
        <a className="nav__brand pf-hide-sm" href="#inicio">{nome}</a>
        <nav aria-label="Seções">
          <ul className="nav__links">
            {links.map((l) => (
              <li key={l.href}>
                <a href={l.href}>{l.label}</a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
