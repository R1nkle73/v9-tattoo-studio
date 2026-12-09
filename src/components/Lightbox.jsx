import { useEffect, useRef } from 'react';
import Media from './Media.jsx';

/**
 * Lightbox com <dialog> nativo: já entrega foco preso, Esc e role correto.
 * Setas ←/→ navegam; clique no fundo fecha.
 */
export default function Lightbox({ items, index, onIndex }) {
  const ref = useRef(null);
  const isOpen = index !== null && items[index];

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (isOpen && !d.open) d.showModal();
    if (!isOpen && d.open) d.close();
  }, [isOpen]);

  const go = (delta) => onIndex((index + delta + items.length) % items.length);
  const onKeyDown = (e) => {
    if (e.key === 'ArrowRight') go(1);
    if (e.key === 'ArrowLeft') go(-1);
  };
  const item = isOpen ? items[index] : null;

  return (
    <dialog
      ref={ref}
      className="lightbox"
      aria-label="Visualização ampliada"
      onClose={() => onIndex(null)}
      onKeyDown={onKeyDown}
      onClick={(e) => e.target === ref.current && ref.current.close()}
    >
      {item && (
        <div className="lightbox__inner">
          <Media {...item} label={`PLACEHOLDER: ${item.title}`} />
          <p className="lightbox__cap"><strong>{item.title}</strong> / {item.category} <span>({index + 1} de {items.length})</span></p>
          <div className="lightbox__bar">
            <button type="button" className="btn" onClick={() => go(-1)} disabled={items.length < 2}>Anterior</button>
            <button type="button" className="btn" onClick={() => go(1)} disabled={items.length < 2}>Próxima</button>
            <button type="button" className="btn btn--accent" onClick={() => ref.current.close()}>Fechar</button>
          </div>
        </div>
      )}
    </dialog>
  );
}
