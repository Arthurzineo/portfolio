# Arthur Gonçalves — Portfolio

Portfólio bilíngue em React, TypeScript, Vinext e Cloudflare Workers.

## Desenvolvimento

Com Node.js 22.13 ou superior e Bash, execute `npm ci` e depois `npm run dev`.
O emulador usa a data de compatibilidade do runtime local. O build mantém a data de `wrangler.jsonc`.

- `npm run lint` verifica o código.
- `npx tsc --noEmit` verifica os tipos, incluindo os bindings opcionais do Worker.
- `npm test` gera o build em `dist/`, valida o Worker e testa o HTML inicial.
- `npm run validate:artifact` repete a validação de um build existente.

## Conteúdo e navegação

A página inicial entrega o portfólio em HTML. As seções e os projetos aceitam links diretos como `#pesquisa` e `#inoichi`. A busca abre com Ctrl+K ou Cmd+K. A escolha de idioma fica armazenada no navegador.

A ilustração de abertura tem duas versões WebP e uma órbita em SVG. O centro da ilustração e o botão **Mapa neural** abrem a visualização 3D em navegadores com WebGL 2. As bibliotecas 3D são carregadas sob demanda. O mapa aceita links como `#/ksc-receiver`. Esc volta ao centro e, na sequência, ao portfólio. Sem WebGL, os links do mapa levam ao conteúdo correspondente na página.

| Arquivo | Conteúdo |
| --- | --- |
| `content/portfolio.ts` | Perfil, projetos, experiência, credenciais e relacionamentos |
| `content/ui.ts` | Navegação em português e inglês |
| `content/experiment.ts` | Valores de F1 e links para a revisão dos dados de pesquisa |
| `components/synapse/focus/Experiment.tsx` | Texto e gráfico da comparação entre entradas originais e normalizadas |
| `content/graph.ts` | Geometria e relações do mapa |
| `app/portfolio.css` e `app/globals.css` | Aparência, mapa, diálogos e adaptações por tamanho de tela |

Os valores de pesquisa correspondem à média de F1 por base de teste, com CatBoost, lex64 e cinco sementes no protocolo histórico LODO C. Para atualizá-los, compare as duas tabelas da mesma revisão e confira a interpretação nos dois idiomas.

O documento [SYNAPSE-OS.md](docs/SYNAPSE-OS.md) registra a versão anterior e a origem dos componentes de terceiros.
