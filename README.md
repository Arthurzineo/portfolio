# Arthur Gonçalves — Portfólio

Área de trabalho inspirada no XFCE, em português e inglês. A página usa React, TypeScript e Vinext com Cloudflare Workers.

## Navegação

- Clique ou toque uma vez para abrir um arquivo ou pasta. Arraste um atalho para reorganizar a área de trabalho. Soltar em um lugar ocupado troca os dois ícones.
- No computador, mova uma janela pela barra de título e redimensione pelo canto inferior direito. Um clique duplo no título alterna a maximização. Use o monitor do painel superior para mostrar ou restaurar a área de trabalho.
- Ctrl+K ou Cmd+K abre a busca. Esc fecha o menu, a galeria ou a janela em primeiro plano.
- O menu Aplicativos oferece uma versão em lista. Ela também está disponível em `#perfil` e é exibida sem JavaScript. Links como `#projetos`, `#pesquisa`, `#inoichi` e `#megazord` abrem o conteúdo correspondente.
- O fundo padrão é Dragon’s Peak. Em **Configurações → Papel de parede**, também estão disponíveis Serra, Ondas e Noite. O terminal abre à esquerda do dragão em telas largas. Em telas verticais, abre abaixo da cabeça quando há espaço.
- O navegador guarda localmente o idioma, o papel de parede e a posição dos ícones. As grades de celular e computador são independentes. Em Configurações, escolha **Organizar ícones** para voltar à disposição inicial.

## Terminal

O terminal interpreta um conjunto limitado de comandos no próprio navegador. Os arquivos são criados com os dados públicos do portfólio. O visitante não tem acesso ao sistema operacional ou aos arquivos do servidor.

```sh
help
tree
cat Sobre mim.txt
cd Projetos
ls
open Megazord
cd ..
whoami
```

Os comandos `fastfetch` e `neofetch` exibem o perfil com um dragão em texto ASCII selecionável. A versão compacta aparece quando a janela tem até 490 px de largura interna.

Tab completa nomes quando há uma única correspondência na pasta atual. As setas percorrem o histórico da sessão. Os arquivos TXT e CSV podem ser baixados pelo visualizador.

## Desenvolvimento

Use Node.js 22.13 ou superior e Bash. Execute `npm ci` e depois `npm run dev`. O build usa a data de compatibilidade de `wrangler.jsonc`.

- `npm run lint` verifica o código.
- `npx tsc --noEmit` verifica os tipos e os bindings do Worker.
- `npm test` gera o build em `dist/`, valida o Worker e testa o HTML inicial.
- `npm run validate:artifact` repete a validação de um build existente.

## Manutenção

| Arquivo | Responsabilidade |
| --- | --- |
| `content/portfolio.ts` | Perfil, contatos, projetos, histórico profissional e formação |
| `content/credentials.ts` | Certificações, cursos, datas de emissão, comprovantes e links públicos |
| `content/experiment.ts` | Tabela controlada do TCC e série histórica com fontes versionadas |
| `content/guides.ts` | Capítulos, explicações e capturas dos projetos em dois idiomas |
| `components/desktop/catalog.ts` | Pastas, arquivos, currículo e aliases de links antigos |
| `components/desktop/Desktop.tsx` e `layout.ts` | Janelas, foco, grade e arraste |
| `components/desktop/Panel.tsx` | Lançador, busca, calendário, tarefas e atalhos |
| `components/desktop/Files.tsx`, `Terminal.tsx` e `Experiment.tsx` | Visualizadores e comandos |
| `app/desktop.css` e `app/windows.css` | Temas em azul, painéis e conteúdo das janelas |

O atalho `#tcc` abre o estudo de generalização de SQLi. A comparação dos três modelos usa médias da tabela de avaliação controlada do artigo revisado em 09/12/2026. O gráfico por base de teste e o CSV usam o protocolo histórico LODO C com CatBoost, lex64 e cinco sementes. As duas coleções têm preparações diferentes. Para atualizá-los, confira se as duas tabelas usam a mesma revisão e revise a interpretação nos dois idiomas. As imagens dos projetos incluem as dimensões originais para preservar a proporção durante o carregamento.

O [documento histórico](docs/SYNAPSE-OS.md) registra a versão anterior e a origem dos componentes de terceiros.

## Projetos, cursos e documentos

Os atalhos `#certificacoes`, `#cursos`, `#comprovantes`, `#megazord` e `#scribrief` abrem as respectivas janelas. Os comandos `cd Cursos`, `cat Cursos.txt` e `open Comprovantes` também acessam esse material. O currículo inclui somente certificações concluídas.

A seção usa os dados e publicações do [perfil do autor no LinkedIn](https://br.linkedin.com/in/arthur-goncalves-security). As fichas incluem links de validação da Alura, do Coursera e do edX. A galeria usa imagens locais e permite filtrar por certificações ou cursos. Os contadores indicam imagens, incluindo as duas faces do certificado de Redes da Alura. As prévias da CompTIA omitem os identificadores do exame. Os recortes de Evasão de Defesas e Introdução ao Pentest na Prática vieram do [validador da Desec](https://desecsecurity.com/valida-certificado) e omitem as chaves. Preserve a precisão das datas originais ao incluir credenciais.

Os projetos Megazord e Scribrief usam doze capturas de demonstração cada. O painel do INOICHI v3 vem do mesmo laboratório do Megazord. A pasta pública recebe apenas os recortes revisados. O Endpoint Receiver demonstra a normalização com um exemplo local fictício.
