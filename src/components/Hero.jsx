import Media from './Media.jsx';
import { site } from '../config/site.js';
import { CATEGORIES } from '../data.js';

export default function Hero() {
  const img = site.hero.image;
  return (
    <section className="hero" id="topo" aria-labelledby="hero-title">
      <div className="hero__text">
        <h1 id="hero-title">
          <span className="hero__logo" aria-hidden="true">V$9</span>
          <span className="visually-hidden">{site.studioName}</span>
        </h1>
        <p className="hero__tag tag" aria-hidden="true">tattoo studio</p>
        <p className="hero__lead">{CATEGORIES.slice(0, 4).join(' / ')}</p>
        <p className="hero__launch">Abertura em {site.launchDate}</p>
        <div className="hero__actions">
          <a className="btn btn--accent" href="#portfolio">Ver portfólio</a>
          <a className="btn" href="#briefing">Iniciar briefing</a>
        </div>
      </div>
      <div className="hero__media">
        <Media
          {...(img ?? {})}
          width={img?.width ?? 800}
          height={img?.height ?? 1000}
          label="PLACEHOLDER: IMAGEM DE DESTAQUE"
          eager
        />
      </div>
    </section>
  );
}
