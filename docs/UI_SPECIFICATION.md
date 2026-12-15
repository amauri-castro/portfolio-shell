# Portfolio Shell — Especificação da interface v1.0

A [página](../src/app/app.html) segue o [sistema de design Engineering Editorial](DESIGN_SYSTEM.md). Os links internos usam âncoras. O primeiro link permite pular a navegação e leva o foco a `main#main`.

## Composição

O cabeçalho fica no fluxo da página. A marca `ac.`, com nome acessível “Amauri Castro”, leva ao topo. Em telas estreitas, a navegação permanece visível abaixo da marca e do seletor de tema.

A apresentação (Hero) é um bloco tipográfico alinhado à esquerda. O nome é o único H1. As ações levam a Projetos e ao GitHub.

| Seção            | Âncora        | Layout                                                                   |
| ---------------- | ------------- | ------------------------------------------------------------------------ |
| 01 / Projetos    | `#projects`   | Um card por linha e dois a partir de `48rem`.                            |
| 02 / Sobre       | `#about`      | A partir de `48rem`, biografia à esquerda e formação e cursos à direita. |
| 03 / Experiência | `#experience` | Cargo, empresa e período ao lado das contribuições a partir de `56rem`.  |
| 04 / Contato     | `#contact`    | Convite para conversar e links para LinkedIn e GitHub.                   |

Em telas menores, as colunas se empilham na ordem de leitura. O rodapé exibe autor e ano após um divisor.

A numeração dos H2 é decorativa (`aria-hidden="true"`). Cada artigo aponta para seu H3 com `aria-labelledby`. Links externos informam a abertura em nova aba e usam `rel="noopener noreferrer"`.

## Cards de projetos

Cada card apresenta mídia em 16:9, status em texto, título, descrição, tecnologias e links independentes para o repositório e a demonstração, quando disponível.

O portfólio usa uma captura real. Sem imagem, o card exibe a primeira tecnologia e o título, como na Estação Meteorológica. Substitua essa composição apenas por uma foto, captura ou diagrama fiel ao estado atual do projeto, com alternativa textual.

## Tema

O seletor nativo oferece **Sistema**, **Claro** e **Escuro**. Por padrão, o CSS acompanha o sistema, inclusive sem JavaScript. A chave `theme` do `localStorage` guarda a escolha manual (`light` ou `dark`). Voltar a **Sistema** remove a chave. Se o armazenamento estiver bloqueado, a escolha vale para a página aberta.

O [script inicial](../public/theme.js) aplica a preferência antes da primeira pintura. O [cabeçalho](../src/app/components/header/header.ts) sincroniza o seletor após a renderização. Mantenha `color-scheme` e `theme-color` coerentes nos dois pontos, sem alterar a estrutura inicial do DOM nem enfraquecer a política de segurança.

## Revisão visual

- Confira os dois temas em 320, 390, 768, 1024 e 1440 px. Teste zoom e textos longos. Procure cortes, sobreposições e rolagem horizontal.
- Percorra a página com o teclado. Verifique âncoras, foco, contraste, movimento reduzido e estados de interação com mouse e teclado.
- Teste a troca de tema, recarga, retorno ao sistema e armazenamento indisponível. Observe a primeira pintura e confira se há erros de hidratação.
- No [build de produção](../README.md), confira HTML pré-renderizado, metadados, manifesto, ícones e imagem social. Quando houver navegador disponível, registre capturas reais em ambos os temas.
