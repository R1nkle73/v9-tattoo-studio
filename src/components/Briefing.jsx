import { useRef, useState } from 'react';
import SectionHead from './SectionHead.jsx';
import { BRIEFING_STEPS, BRIEFING_OPTIONS as OPT } from '../data.js';
import { site } from '../config/site.js';
import { whatsappUrl } from '../lib/whatsapp.js';

const INITIAL = { idea: '', style: '', area: '', size: '', color: '', refs: '', name: '', availability: '' };
// Campos obrigatórios por etapa (índice 0-based).
const REQUIRED = [['idea', 'style'], ['area', 'size'], [], ['name']];
const LABELS = { idea: 'a ideia', style: 'o estilo', area: 'o local do corpo', size: 'o tamanho', name: 'seu nome' };

/** Texto final do briefing, usado no WhatsApp e no botão "Copiar". */
function buildMessage(f) {
  const line = (k, v) => (v ? `${k}: ${v}` : null);
  return [
    site.whatsapp.greeting,
    '',
    '*BRIEFING*',
    line('Nome', f.name),
    line('Ideia', f.idea),
    line('Estilo', f.style),
    line('Local', f.area),
    line('Tamanho', f.size),
    line('Cor', f.color),
    line('Referências', f.refs),
    line('Disponibilidade', f.availability),
  ].filter((l) => l !== null).join('\n');
}

export default function Briefing() {
  const [step, setStep] = useState(0);
  const [f, setF] = useState(INITIAL);
  const [error, setError] = useState('');
  const [copied, setCopied] = useState('');
  const headingRef = useRef(null);

  const set = (k) => (e) => { setF((p) => ({ ...p, [k]: e.target.value })); setError(''); };
  const missing = () => REQUIRED[step].filter((k) => !f[k].trim());

  const move = (to) => {
    setStep(to);
    setCopied('');
    // Leva o foco ao título da etapa para leitores de tela e teclado.
    requestAnimationFrame(() => headingRef.current?.focus());
  };
  const next = () => {
    const m = missing();
    if (m.length) return setError(`Preencha ${m.map((k) => LABELS[k]).join(' e ')} para continuar.`);
    move(step + 1);
  };
  const reset = () => { setF(INITIAL); setError(''); move(0); };

  const message = buildMessage(f);
  const link = whatsappUrl(site.whatsapp.number, message);
  const canSend = step === 3 && missing().length === 0;

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(message);
      setCopied('Briefing copiado.');
    } catch {
      setCopied('Não foi possível copiar automaticamente. Selecione o texto acima e copie manualmente.');
    }
  };

  const field = (id, label, input) => (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      {input}
    </div>
  );
  const select = (id, opts) => (
    <select id={id} value={f[id]} onChange={set(id)}>
      <option value="">Selecione</option>
      {opts.map((o) => <option key={o}>{o}</option>)}
    </select>
  );

  return (
    <section className="section briefing" id="briefing" aria-labelledby="briefing-title">
      <SectionHead id="briefing-title" title="Briefing" tag="conte sua ideia" />
      <ol className="steps" aria-label="Etapas do briefing">
        {BRIEFING_STEPS.map((s, i) => (
          <li key={s} aria-current={i === step ? 'step' : undefined} className={i <= step ? 'is-done' : ''}>
            {i + 1}. {s}
          </li>
        ))}
      </ol>

      <form className="briefing__form" onSubmit={(e) => e.preventDefault()} noValidate>
        <fieldset>
          <legend ref={headingRef} tabIndex={-1}>Etapa {step + 1} de 4: {BRIEFING_STEPS[step]}</legend>

          {step === 0 && (<>
            {field('idea', 'Qual é a sua ideia?', <textarea id="idea" rows="5" value={f.idea} onChange={set('idea')} />)}
            {field('style', 'Estilo desejado', select('style', OPT.styles))}
          </>)}

          {step === 1 && (<>
            {field('area', 'Onde no corpo?', select('area', OPT.areas))}
            {field('size', 'Tamanho aproximado', select('size', OPT.sizes))}
          </>)}

          {step === 2 && (<>
            {field('color', 'Cor', select('color', OPT.colors))}
            {field('refs', 'Referências (opcional)', <textarea id="refs" rows="4" value={f.refs} onChange={set('refs')} aria-describedby="refs-hint" />)}
            <p id="refs-hint" className="hint">Para enviar imagens de referência, anexe-as na conversa do WhatsApp depois de enviar o briefing.</p>
          </>)}

          {step === 3 && (<>
            {field('name', 'Seu nome', <input id="name" type="text" autoComplete="name" value={f.name} onChange={set('name')} />)}
            {field('availability', 'Dias/horários que costumam funcionar (opcional)', <input id="availability" type="text" value={f.availability} onChange={set('availability')} />)}
            <p className="field__label">Resumo do que será enviado</p>
            <pre className="summary">{message}</pre>
          </>)}
        </fieldset>

        <p className="form-error" role="alert">{error}</p>

        <div className="briefing__actions">
          {step > 0 && <button type="button" className="btn" onClick={() => move(step - 1)}>Voltar</button>}
          {step < 3 && <button type="button" className="btn btn--accent" onClick={next}>Continuar</button>}
          {step === 3 && link && canSend && (
            <a className="btn btn--accent" href={link} target="_blank" rel="noopener noreferrer">Enviar pelo WhatsApp</a>
          )}
          {step === 3 && (
            <button type="button" className="btn" onClick={() => (canSend ? copy() : setError('Preencha seu nome para continuar.'))}>Copiar briefing</button>
          )}
          <button type="button" className="btn btn--ghost" onClick={reset}>Recomeçar</button>
        </div>

        <p className="hint" role="status">{copied}</p>
        {step === 3 && !link && (
          <p className="pending">[WHATSAPP PENDENTE: número ainda não configurado em src/config/site.js. Por enquanto use "Copiar briefing".]</p>
        )}
      </form>
    </section>
  );
}
