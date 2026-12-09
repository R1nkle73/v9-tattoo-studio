import SectionHead from './SectionHead.jsx';
import { PROCESS } from '../data.js';

export default function Process() {
  return (
    <section className="section" id="processo" aria-labelledby="processo-title">
      <SectionHead id="processo-title" title="Atendimento" tag="como funciona" />
      {/* Lista ordenada: é uma sequência real, então a numeração tem significado. */}
      <ol className="process">
        {PROCESS.map((s) => (
          <li key={s.title}>
            <h3>{s.title}</h3>
            <p>{s.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
