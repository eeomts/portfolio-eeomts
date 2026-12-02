import { ArrowUpRight } from './Icons.jsx';

export default function Button({ variant = 'solid', arrow = false, href, external = false, children }) {
  const ext = external ? { target: '_blank', rel: 'noopener noreferrer' } : {};
  return (
    <a className={`mm-btn mm-btn--${variant}`} href={href} {...ext}>
      <span className="mm-btn__label">{children}</span>
      {arrow && (
        <span className="mm-btn__arrow">
          <ArrowUpRight />
        </span>
      )}
    </a>
  );
}
