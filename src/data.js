/**
 * Dados de conteúdo centralizados.
 * Conteúdo marcado como PLACEHOLDER deve ser substituído pelo material real.
 */

export const NAV_LINKS = [
  { href: '#artista', label: 'Artista' },
  { href: '#portfolio', label: 'Portfólio' },
  { href: '#estilos', label: 'Estilos' },
  { href: '#processo', label: 'Processo' },
  { href: '#briefing', label: 'Briefing' },
];

export const CATEGORIES = ['BLACKWORK', 'FINE LINE', 'OLD SCHOOL', 'BLACK & GREY', 'OUTROS'];

/**
 * Portfólio. PLACEHOLDER: sem `src`, o site exibe um bloco identificado.
 * Para um trabalho real: { src: '/images/portfolio/x.webp', width, height, alt }.
 */
export const PORTFOLIO = [
  { id: 'p01', category: 'BLACKWORK' },
  { id: 'p02', category: 'FINE LINE' },
  { id: 'p03', category: 'OLD SCHOOL' },
  { id: 'p04', category: 'BLACK & GREY' },
  { id: 'p05', category: 'BLACKWORK' },
  { id: 'p06', category: 'OUTROS' },
  { id: 'p07', category: 'FINE LINE' },
  { id: 'p08', category: 'OLD SCHOOL' },
  { id: 'p09', category: 'BLACK & GREY' },
].map((item, i) => ({
  title: `Trabalho ${String(i + 1).padStart(2, '0')}`,
  src: null,
  width: 1000,
  height: 1200,
  alt: '',
  ...item,
}));

/** Descrições genéricas e factuais de cada estilo (revisar com a artista). */
export const STYLES = [
  { category: 'BLACKWORK', text: 'Preenchimentos sólidos em preto, formas gráficas e contraste máximo.' },
  { category: 'FINE LINE', text: 'Traço fino e delicado, com foco em precisão e detalhes sutis.' },
  { category: 'OLD SCHOOL', text: 'Contornos grossos, paleta reduzida e iconografia clássica da tatuagem tradicional.' },
  { category: 'BLACK & GREY', text: 'Degradês em tons de cinza, sombras suaves e realismo em escala de preto.' },
  { category: 'OUTROS', text: 'Projetos que fogem das categorias acima. Conte sua ideia no briefing.' },
];

/**
 * Processo de atendimento. Sequência real, por isso numerada.
 * PENDENTE: confirmar etapas, prazos e políticas com a artista antes do lançamento.
 */
export const PROCESS = [
  { title: 'Briefing', text: 'Você preenche o formulário do site com a ideia, o local do corpo e o tamanho.' },
  { title: 'Conversa', text: 'O briefing chega por WhatsApp e a conversa segue por lá.' },
  { title: 'Projeto', text: 'A arte é alinhada com você antes de qualquer sessão.' },
  { title: 'Sessão', text: 'Dia marcado, arte aprovada, tatuagem feita.' },
  { title: 'Cuidados', text: 'Orientações de cicatrização para a pele ficar bem.' },
];

/** Etapas e opções do briefing (4 etapas). */
export const BRIEFING_STEPS = ['Ideia', 'Local', 'Detalhes', 'Contato'];

export const BRIEFING_OPTIONS = {
  styles: [...CATEGORIES, 'Não sei ainda'],
  areas: ['Braço', 'Antebraço', 'Perna', 'Costas', 'Peito', 'Costelas', 'Mão / dedos', 'Pescoço', 'Outro'],
  sizes: ['Pequena (até 8 cm)', 'Média (8 a 15 cm)', 'Grande (15 a 30 cm)', 'Fechamento / projeto grande', 'Não sei ainda'],
  colors: ['Preto e cinza', 'Colorida', 'Não sei ainda'],
};
