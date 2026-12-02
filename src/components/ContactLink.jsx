import Label from './Label.jsx';
import { ArrowUpRight } from './Icons.jsx';

export default function ContactLink({ rotulo, valor, href, externo = false }) {
  const ext = externo ? { target: '_blank', rel: 'noopener noreferrer' } : {};
  return (
    <a className="mm-contact" href={href} {...ext}>
      <Label>{rotulo}</Label>
      <span className="mm-contact__value">
        {valor}
        <ArrowUpRight size={20} />
      </span>
    </a>
  );
}
