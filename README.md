# Portfólio de Amauri Castro

[amauricastro.dev.br](https://amauricastro.dev.br/) reúne meus projetos, formação, experiência como desenvolvedor full stack e canais de contato.

O site usa Angular, TypeScript e SCSS. Os componentes standalone formam uma única página com navegação por âncoras. O Angular gera o HTML durante o build e o hidrata no navegador. O Cloudflare Pages serve os arquivos estáticos.

## Executar localmente

Na raiz do repositório, use as versões de [Node.js](.node-version) e [npm](package.json) definidas pelo projeto (`.node-version` e `packageManager`).

```sh
npm ci
npm start
```

Acesse [localhost:4200](http://localhost:4200/). Se a atualização automática (HMR) exibir uma versão antiga da seção, reinicie o servidor com `Ctrl+C` e `npm start`.

## Atualizar o portfólio

- **Conteúdo profissional** — edite o HTML da seção em [`src/app/sections/`](src/app/sections/). O cabeçalho e o rodapé ficam em [`src/app/components/`](src/app/components/).
- **Projetos** — adicione um item à lista em [`projects.ts`](src/app/sections/projects/projects.ts) seguindo o tipo `Project`. Use um `id` único e informe `demoUrl` apenas se houver uma demonstração pública.
- **Imagens** — salve a captura em [`public/projects/`](public/projects/) e use um caminho como `/projects/portfolio.webp` em `image.src`. Descreva a imagem em `image.alt`. Se não houver imagem, omita `image`.
- **Testes** — ao alterar a lista, revise os casos correspondentes em [`projects.spec.ts`](src/app/sections/projects/projects.spec.ts), inclusive a quantidade esperada de projetos.

## Testar e gerar a versão de produção

```sh
npm test -- --watch=false
npm run build
```

O Vitest executa a suíte de testes uma vez. O build gera a página pré-renderizada em `dist/portfolio-shell/browser/`, diretório de publicação no Cloudflare Pages.

## Referências

- [Sistema de design](docs/DESIGN_SYSTEM.md) — cores, tipografia e estados de interação.
- [Especificação da interface](docs/UI_SPECIFICATION.md) — composição, comportamento e revisão visual.
