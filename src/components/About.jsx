import Media from './Media.jsx';
import SectionHead from './SectionHead.jsx';
import { site } from '../config/site.js';

export default function About() {
  const { name, bio, photo } = site.artist;
  return (
    <section className="section about" id="artista" aria-labelledby="artista-title">
      <SectionHead id="artista-title" title="A artista" tag="quem assina" />
      <div className="about__grid">
        <Media {...(photo ?? {})} width={photo?.width ?? 900} height={photo?.height ?? 1200} label="PLACEHOLDER: FOTO DA ARTISTA" />
        <div className="about__body">
          {name ? <h3 className="about__name">{name}</h3> : <p className="pending">[NOME DA ARTISTA PENDENTE]</p>}
          {bio.length ? (
            bio.map((p, i) => <p key={i}>{p}</p>)
          ) : (
            <p className="pending">[BIOGRAFIA PENDENTE: aguardando texto da artista. Editar em src/config/site.js]</p>
          )}
        </div>
      </div>
    </section>
  );
}
