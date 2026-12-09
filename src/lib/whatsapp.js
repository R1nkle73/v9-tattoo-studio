/** Utilitários de WhatsApp (puros e testáveis). */

/** Mantém só dígitos; retorna '' se não houver número configurado. */
export const cleanNumber = (n) => String(n ?? '').replace(/\D/g, '');

/** Monta o link wa.me ou retorna null se o número não estiver configurado. */
export function whatsappUrl(number, text) {
  const n = cleanNumber(number);
  // Menos de 10 dígitos não forma um número válido (DDI+DDD+número): trata como não configurado.
  if (n.length < 10) return null;
  return `https://wa.me/${n}?text=${encodeURIComponent(text)}`;
}
