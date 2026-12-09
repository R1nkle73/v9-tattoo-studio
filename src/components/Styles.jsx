import SectionHead from './SectionHead.jsx';
import { STYLES } from '../data.js';

export default function Styles({ onSelect }) {
  return (
    <section className="section styles" id="estilos" aria-labelledby="estilos-title">
      <SectionHead id="estilos-title" title="Estilos" tag="escolha o seu" />
      <ul className="styles__list">
        {STYLES.map((s) => (
          <li key={s.category} className="styles__row">
            <h3>{s.category}</h3>
            <p>{s.text}</p>
            <button type="button" className="btn" onClick={() => onSelect(s.category)}>
              Ver no portfólio<span className="visually-hidden">: {s.category}</span>
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}
