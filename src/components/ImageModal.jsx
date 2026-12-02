import { useEffect, useRef } from 'react';
import { Close } from './Icons.jsx';

export default function ImageModal({ projeto, onClose }) {
  const closeRef = useRef(null);

  useEffect(() => {
    if (!projeto) return undefined;
    const onKey = (e) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [projeto, onClose]);

  if (!projeto) return null;
  const duas = projeto.imagens.length > 1;

  return (
    <div className="pf-modal" role="dialog" aria-modal="true" aria-label={projeto.titulo} onClick={onClose}>
      <button ref={closeRef} type="button" className="pf-modal__close" aria-label="Fechar" onClick={onClose}>
        <Close />
      </button>
      <p className="pf-modal__title">{projeto.titulo}</p>
      <div className={`pf-modal__grid${duas ? ' pf-modal__grid--two' : ''}`} onClick={(e) => e.stopPropagation()}>
        {projeto.imagens.map((img) => (
          <img key={img.src} src={img.src} alt={img.alt} />
        ))}
      </div>
    </div>
  );
}
