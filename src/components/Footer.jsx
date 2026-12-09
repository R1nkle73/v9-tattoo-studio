import { site } from '../config/site.js';
import { NAV_LINKS } from '../data.js';
import { whatsappUrl } from '../lib/whatsapp.js';

export default function Footer() {
  const socials = site.socials.filter((s) => /^https?:\/\//i.test(s.url));
  const wa = whatsappUrl(site.whatsapp.number, site.whatsapp.greeting);
  return (
    <footer className="footer">
      <p className="footer__logo" aria-hidden="true">V$9</p>
      <nav aria-label="Rodapé">
        <ul className="footer__list">
          {NAV_LINKS.map((l) => <li key={l.href}><a href={l.href}>{l.label}</a></li>)}
        </ul>
      </nav>
      <div>
        <h2 className="footer__title">Redes e contato</h2>
        {socials.length || wa ? (
          <ul className="footer__list">
            {socials.map((s) => (
              <li key={s.label}><a href={s.url} target="_blank" rel="noopener noreferrer">{s.label}</a></li>
            ))}
            {wa && <li><a href={wa} target="_blank" rel="noopener noreferrer">WhatsApp</a></li>}
          </ul>
        ) : (
          <p className="pending">[REDES E CONTATO PENDENTES]</p>
        )}
      </div>
      <p className="footer__legal">© {new Date().getFullYear()} {site.studioName}</p>
    </footer>
  );
}
