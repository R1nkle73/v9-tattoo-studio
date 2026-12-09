# V$9 Tattoo Studio

Site de portfólio e apresentação do V$9 Tattoo Studio. React + Vite + JavaScript + CSS, sem backend.
Lançamento previsto: **10/12/2026**.

> Regras permanentes do projeto (conteúdo, arquitetura, visual, qualidade) estão em [`CLAUDE.md`](./CLAUDE.md).

## Requisitos
- Node.js **20.19 ou superior** (ou 22.12+)
- npm 10+

## Instalação e execução local
```bash
npm install        # instala as dependências
npm run dev        # servidor de desenvolvimento (http://localhost:5173)
npm run build      # build de produção em dist/
npm run preview    # serve o build localmente (http://localhost:4173) para conferir antes de publicar
```

## Estrutura
```
src/data.js            conteúdo: categorias, portfólio, estilos, processo, opções do briefing
src/config/site.js     dados da marca/artista, WhatsApp, redes sociais, imagens do hero/artista
src/config/theme.css   tokens visuais (cor de destaque em --accent)
src/components/        componentes reutilizáveis
src/styles/            base.css e components.css
src/lib/whatsapp.js    montagem do link wa.me
public/                arquivos servidos como estão (favicon, robots.txt, images/)
```

## Preenchendo o conteúdo real
Nada é inventado: tudo que falta aparece como **placeholder identificado** (borda tracejada / "PLACEHOLDER").

| O quê | Onde |
|---|---|
| Nome e biografia da artista, foto | `src/config/site.js` → `artist` |
| Imagem de destaque do hero | `src/config/site.js` → `hero.image` |
| Número de WhatsApp (só dígitos, DDI+DDD, ex.: `55XXXXXXXXXXX`) e mensagem inicial | `src/config/site.js` → `whatsapp` |
| Redes sociais (URL completa com `https://`) | `src/config/site.js` → `socials` |
| Trabalhos do portfólio | `src/data.js` → `PORTFOLIO` + arquivos em `public/images/portfolio/` |
| Textos de estilos e etapas do atendimento | `src/data.js` → `STYLES`, `PROCESS` (revisar com a artista) |
| Cor de destaque (vermelho) | `src/config/theme.css` → `--accent` |

### Imagens
1. Coloque os arquivos reais em `public/images/{hero,artist,portfolio}/` (JPG/WebP, lado maior ≤ 1600 px, idealmente < 300 KB).
2. Referencie com caminho absoluto a partir da raiz: `/images/portfolio/arquivo.webp` (funciona em produção porque o site é servido na raiz).
3. Sempre informe `width`, `height` e `alt` descritivo (evita salto de layout e garante acessibilidade).

### Comportamento quando os contatos não estão configurados
- **WhatsApp vazio ou inválido (menos de 10 dígitos):** o botão "Enviar pelo WhatsApp" e o link do footer **não aparecem**. O briefing segue funcionando com "Copiar briefing" e mostra um aviso pendente.
- **Redes sem URL `https://`:** não são exibidas. Se nenhuma estiver configurada, o footer mostra um aviso pendente.
- Nenhum botão ou link do site fica sem ação (verificado por teste automatizado nos dois cenários).

## Open Graph (compartilhamento em redes sociais)
Já configurado em `index.html`: `og:type`, `og:locale`, `og:site_name`, `og:title`, `og:description` e `twitter:card=summary`.

**Depende de material/decisão externa (comentado em `index.html`, não ativado):**
- `og:image` + `og:image:alt`: precisa de uma **imagem real aprovada** (recomendado 1200×630, JPG/PNG, < 1 MB, URL absoluta `https://`). Ao adicionar, troque `twitter:card` para `summary_large_image`.
- `og:url` e `<link rel="canonical">`: precisam do **domínio final**.

Sem `og:image`, os links compartilhados aparecem só com título e descrição. Depois de publicar, valide o resultado com o depurador de compartilhamento de cada rede (cache costuma exigir reprocessar).

## Identidade visual (paleta)
Todas as cores vivem em `src/config/theme.css`. Nenhum componente define cor própria.

| Token | Valor | Uso |
|---|---|---|
| `--black` | `#000000` | fundo (cor predominante) |
| `--paper` | `#ece9e2` | off-white: textos e elementos claros |
| `--gray-1` / `--gray-2` / `--gray-3` | `#1a1a1a` / `#2e2e2e` / `#8c8c8c` | superfícies, divisórias, logo decorativo do rodapé, texto secundário |
| `--accent` | `#e32636` | vermelho de destaque: ações, filtro/etapa ativos, assinaturas manuscritas, números do processo |
| `--accent-ink` | `#000000` | texto sobre o vermelho (off-white sobre ele teria só 3,8:1) |

O vermelho deve ser destaque, não cor dominante. Para trocá-lo, altere `--accent` **e** o `fill` de `public/favicon.svg` (SVG de favicon não lê variáveis CSS).

## Noindex temporário
Enquanto o site tiver placeholders, a indexação está bloqueada por `<meta name="robots" content="noindex, nofollow">` no `index.html` (procure por `NOINDEX TEMPORÁRIO`).
- O `robots.txt` continua com `Allow: /` de propósito: com `Disallow: /` o buscador não leria o noindex e a URL ainda poderia aparecer nos resultados.
- **No lançamento:** remova a meta `robots` do `index.html`, republique e (opcional) peça reindexação.
- Isso impede a indexação por buscadores, mas **não torna o site privado**: quem tiver o link acessa. Para restringir acesso, use a proteção de deploy da Vercel.

## Enviar para um repositório GitHub privado
O projeto já está com `.gitignore` (protege `node_modules/`, `dist/`, `.env*`, `.vercel/`, logs, arquivos de SO/editor e `*.zip`). Não há credenciais no código; o projeto não usa variáveis de ambiente.

```bash
git init -b main
git config user.name  "SEU NOME"       # defina a identidade se ainda não houver
git config user.email "SEU@EMAIL"
git add -A
git status                              # conferir: nada de node_modules, dist ou .env
git commit -m 'Versão inicial do V$9 Tattoo Studio'
```
Depois, crie o repositório **privado** no GitHub (interface web: *New repository → Private*, sem README/.gitignore) e conecte:
```bash
git remote add origin git@github.com:SEU-USUARIO/v9-tattoo-studio.git
git push -u origin main
```
(ou, com o GitHub CLI: `gh repo create v9-tattoo-studio --private --source=. --push`).

## Publicação na Vercel
O projeto é um site estático (Vite). A Vercel detecta o framework automaticamente, por isso **não existe `vercel.json`**: não há rotas de cliente (a navegação usa âncoras `#`), então não são necessários rewrites. Crie o arquivo apenas se, no futuro, forem adicionadas rotas, headers ou redirects.

Configuração esperada no projeto da Vercel:

| Campo | Valor |
|---|---|
| Framework Preset | Vite |
| Build Command | `npm run build` |
| Output Directory | `dist` |
| Install Command | `npm install` |
| Node.js Version | 20.x ou 22.x |
| Variáveis de ambiente | nenhuma |

### Passo a passo (via Git, recomendado)
1. Crie um repositório e envie o código (o `.gitignore` já exclui `node_modules`, `dist` e `.env*`).
2. Na Vercel (conta com acesso ao repositório privado): **Add New → Project** → importe o repositório → confirme os valores acima → **Deploy**.
3. Cada push na branch principal gera uma nova versão de produção; as demais branches geram previews.

### Via CLI
```bash
npm i -g vercel
vercel          # deploy de preview
vercel --prod   # produção (somente após aprovação)
```

### Domínio
Adicionar em **Project → Settings → Domains** e configurar o DNS conforme as instruções da Vercel. Depois, ativar `og:url`/canonical e o Sitemap no `robots.txt`.

## Checklist antes de divulgar
- [ ] Nome, bio e foto da artista preenchidos
- [ ] Trabalhos reais no portfólio (substituindo todos os placeholders)
- [ ] Imagem do hero (opcional) e imagem Open Graph
- [ ] WhatsApp e redes sociais configurados e testados
- [ ] Textos de `STYLES` e `PROCESS` aprovados pela artista
- [ ] Domínio definido; `og:url`, canonical e sitemap ativados
- [ ] Texto "Abertura em 10.12.2026" do hero revisado após o lançamento (`launchDate` em `site.js`)
- [ ] Teste em celular real e `npm run build` sem erros
- [ ] **Remover o noindex temporário** do `index.html` (e ativar sitemap/`og:url`/canonical) quando o conteúdo real estiver no ar
