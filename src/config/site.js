/**
 * Configurações editáveis do site.
 * Tudo que estiver vazio ('' / null / []) é tratado como PENDENTE:
 * o site mostra um placeholder identificado ou omite o elemento dependente.
 * NÃO preencher com dados inventados. Este arquivo é público (vai para o bundle).
 */
export const site = {
  studioName: 'V$9 Tattoo Studio',
  launchDate: '10.12.2026',

  hero: {
    // { src: '/images/hero/arquivo.webp', width: 1200, height: 1500, alt: '...' }
    image: null,
  },

  artist: {
    name: '', // PENDENTE: nome da artista
    // PENDENTE: biografia. Cada item do array vira um parágrafo.
    bio: [],
    // { src: '/images/artist/arquivo.webp', width: 900, height: 1200, alt: '...' }
    photo: null,
  },

  whatsapp: {
    // PENDENTE: somente dígitos com DDI+DDD, ex.: '55XXXXXXXXXXX'. Vazio = envio direto desativado.
    number: '',
    greeting: 'Olá! Vim pelo site do V$9 Tattoo Studio e gostaria de pedir um orçamento.',
  },

  // PENDENTE: preencher { label, url } para cada rede. A url deve começar com https://.
  // Itens sem url válida não são exibidos.
  socials: [
    { label: 'Instagram', url: '' },
    { label: 'TikTok', url: '' },
    { label: 'Pinterest', url: '' },
  ],
};
