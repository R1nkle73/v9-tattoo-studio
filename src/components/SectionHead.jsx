export default function SectionHead({ id, title, tag }) {
  return (
    <header className="section-head">
      <h2 id={id}>{title}</h2>
      {tag && <p className="tag" aria-hidden="true">{tag}</p>}
    </header>
  );
}
