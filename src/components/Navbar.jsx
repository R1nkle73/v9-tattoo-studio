import { useEffect, useState } from 'react';
import { NAV_LINKS } from '../data.js';
import { site } from '../config/site.js';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  // Esc fecha o menu mobile.
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === 'Escape' && close();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header className="navbar">
      <a className="navbar__brand" href="#topo" onClick={close} aria-label={`${site.studioName}, início`}>V$9</a>
      <button
        className="navbar__toggle"
        type="button"
        aria-expanded={open}
        aria-controls="menu-principal"
        onClick={() => setOpen((o) => !o)}
      >
        {open ? 'Fechar' : 'Menu'}
      </button>
      <nav id="menu-principal" className={`navbar__menu ${open ? 'is-open' : ''}`} aria-label="Principal">
        <ul>
          {NAV_LINKS.map((l) => (
            <li key={l.href}><a href={l.href} onClick={close}>{l.label}</a></li>
          ))}
        </ul>
        <a className="btn btn--accent navbar__cta" href="#briefing" onClick={close}>Pedir orçamento</a>
      </nav>
    </header>
  );
}
