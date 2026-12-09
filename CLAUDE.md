# V$9 Tattoo Studio — Regras permanentes do projeto

Site de portfólio e apresentação de uma tatuadora. Lançamento previsto: **10/12/2026**.

## Stack (obrigatória)
React + Vite + JavaScript (sem TypeScript) + CSS moderno. Sem backend inicialmente.
Dependências permitidas: react, react-dom, vite, @vitejs/plugin-react e fontes self-hosted (@fontsource/*).
Qualquer nova dependência exige justificativa explícita.

## Regras de conteúdo (INEGOCIÁVEIS)
1. NÃO inventar nome, biografia, contatos ou qualquer informação da tatuadora.
2. NÃO inventar fotografias de trabalhos reais. Sem imagem real, usar o componente `Media` em modo placeholder (rotulado "PLACEHOLDER").
3. Conteúdo pendente aparece como placeholder identificado, nunca como texto "plausível".
4. NÃO criar funcionalidades desnecessárias.
5. NÃO deixar botões/links sem funcionamento. Se um dado (ex.: número de WhatsApp) não existe, o elemento dependente não é renderizado ou é substituído por alternativa funcional.
6. NÃO expor informação privada em arquivos públicos (`public/`, `src/`). Nada de chaves, tokens ou dados pessoais não autorizados.
7. Código organizado e documentado (comentários curtos explicando o "porquê").

## Arquitetura
- `src/data.js` — TODOS os dados de conteúdo (categorias, portfólio, estilos, processo, opções do briefing).
- `src/config/site.js` — dados editáveis da marca/artista/WhatsApp/redes/SEO.
- `src/config/theme.css` — tokens visuais. Cor de destaque (vermelho) controlada por `--accent`. Nenhuma cor fora dos tokens.
- `src/styles/` — base.css (reset/tipografia) e components.css.
- `src/components/` — componentes reutilizáveis, um por arquivo.
- `src/lib/` — utilitários puros (ex.: montagem do link do WhatsApp).
- `public/images/{hero,artist,portfolio}/` — imagens reais, quando recebidas.

## Direção visual
Underground, urbano, editorial, brutalista. Preto predominante, off-white, cinza e vermelho intenso (`--accent`, #E32636) apenas como destaque, nunca como cor dominante. Sem rosa/magenta.
Tipografia: Anton (display), Permanent Marker (assinaturas/tags de street art), Archivo (texto).
Evitar cara de template: sem cards arredondados idênticos, sem gradientes decorativos, sem fade-in em tudo.
Movimento mínimo e sempre respeitando `prefers-reduced-motion`.

## Qualidade mínima
- Responsivo de 320px a desktop largo.
- Acessibilidade: HTML semântico, foco visível, skip link, `aria-*` corretos, contraste AA, navegação por teclado (incl. lightbox e briefing).
- Performance: imagens com `loading="lazy"`, `width`/`height`, fontes self-hosted, sem libs pesadas.
- SEO: title, description, Open Graph, `lang="pt-BR"`, robots.txt.
- Um build que passa NÃO significa projeto concluído: revisar conteúdo, acessibilidade e pendências.

## Comandos
`npm run dev` · `npm run build` · `npm run preview`
