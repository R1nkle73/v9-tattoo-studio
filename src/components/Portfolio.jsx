import { useMemo, useState } from 'react';
import SectionHead from './SectionHead.jsx';
import Media from './Media.jsx';
import Lightbox from './Lightbox.jsx';
import { CATEGORIES, PORTFOLIO } from '../data.js';

const FILTERS = ['TODOS', ...CATEGORIES];

export default function Portfolio({ filter, onFilter }) {
  const [openIndex, setOpenIndex] = useState(null);
  const items = useMemo(
    () => (filter === 'TODOS' ? PORTFOLIO : PORTFOLIO.filter((p) => p.category === filter)),
    [filter],
  );

  return (
    <section className="section" id="portfolio" aria-labelledby="portfolio-title">
      <SectionHead id="portfolio-title" title="Portfólio" tag="trabalhos" />
      <div className="filters" role="group" aria-label="Filtrar por categoria">
        {FILTERS.map((f) => (
          <button key={f} type="button" className="chip" aria-pressed={filter === f} onClick={() => onFilter(f)}>
            {f}
          </button>
        ))}
      </div>
      <p className="visually-hidden" role="status">{items.length} trabalhos exibidos</p>

      {items.length === 0 ? (
        <p className="pending">Nenhum trabalho nesta categoria ainda.</p>
      ) : (
        <ul className="mosaic">
          {items.map((item, i) => (
            <li key={item.id}>
              <button type="button" className="mosaic__item" onClick={() => setOpenIndex(i)} aria-label={`Ampliar: ${item.title}, ${item.category}`}>
                <Media {...item} label={`PLACEHOLDER: ${item.title}`} />
                <span className="mosaic__cap">{item.category}</span>
              </button>
            </li>
          ))}
        </ul>
      )}

      <Lightbox items={items} index={openIndex} onIndex={setOpenIndex} />
    </section>
  );
}
