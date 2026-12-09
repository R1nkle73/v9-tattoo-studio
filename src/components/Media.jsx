/**
 * Imagem real (quando `src` existe) ou placeholder identificado.
 * Nunca simula uma foto de trabalho real.
 */
export default function Media({ src, alt, width, height, label = 'PLACEHOLDER', eager = false, className = '' }) {
  if (src) {
    return (
      <img
        className={`media ${className}`}
        src={src}
        alt={alt}
        width={width}
        height={height}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
      />
    );
  }
  return (
    <div
      className={`media media--placeholder ${className}`}
      role="img"
      aria-label={`Espaço reservado: ${label}`}
      style={width && height ? { aspectRatio: `${width} / ${height}` } : undefined}
    >
      <span>{label}</span>
    </div>
  );
}
