# Engineering Editorial — Sistema de design v1.0

A tipografia e o conteúdo orientam a leitura. Use espaço em branco e divisores discretos. Evite sombras decorativas, gradientes, efeitos de terminal e animações ornamentais.

## Cores e marca

Os componentes usam os tokens semânticos de [`src/styles.scss`](../src/styles.scss). A função `light-dark()` escolhe a cor de acordo com o `color-scheme` ativo.

| Token                    | Claro     | Escuro    |
| ------------------------ | --------- | --------- |
| `--color-bg`             | `#FAFAF8` | `#101113` |
| `--color-surface`        | `#FFFFFF` | `#191B1F` |
| `--color-border`         | `#E2E2DE` | `#2D3036` |
| `--color-text`           | `#202124` | `#F4F4F5` |
| `--color-text-secondary` | `#555960` | `#A1A1AA` |
| `--color-text-muted`     | `#6F737B` | `#85858E` |
| `--color-accent`         | `#A26316` | `#E9A23B` |
| `--color-accent-subtle`  | `#F7EDDD` | `#30271C` |
| `--color-action-bg`      | `#242528` | `#E9A23B` |
| `--color-action-text`    | `#FFFFFF` | `#101113` |

A marca `ac.` tem ponto âmbar. Favicons e ícones usam letras claras sobre fundo escuro. Reserve o âmbar para detalhes, metadados, foco e ação primária no tema escuro.

O texto discreto `#6F737B` sobre `#FAFAF8` atinge 4,55:1. Verifique cada combinação de texto e fundo, inclusive em superfícies tingidas. Para WCAG 2.2 AA, use no mínimo 4,5:1 para texto comum e 3:1 para texto grande e indicadores visuais essenciais.

## Tipografia e espaço

Geist é a fonte da interface. JetBrains Mono identifica numeração, datas, tecnologias e código. Os [arquivos WOFF2 e as licenças OFL](../public/fonts/) ficam no projeto. Preserve os caracteres do português, `font-display: swap` e as fontes alternativas do sistema.

| Uso              | Tamanho de referência | Peso    | Entrelinha |
| ---------------- | --------------------- | ------- | ---------- |
| H1               | 36–56 px              | 600     | 1.1        |
| H2               | 26–32 px              | 600     | 1.2        |
| H3               | 18–22 px              | 600     | 1.35       |
| Subtítulo        | 18–24 px              | 400     | 1.4        |
| Corpo            | 16 px                 | 400     | 1.65       |
| Texto secundário | 14 px                 | 400     | 1.5        |
| Metadados        | 13 px                 | 400–500 | 1.5        |

- Use `rem` e `clamp()` para tamanhos fluidos. Reserve maiúsculas para rótulos curtos.
- Limite o conteúdo a `72rem` e a leitura a cerca de `65ch`. Mantenha margens fluidas.
- Reutilize os tokens `--space-*`, divisores de 1 px e raios de 4 ou 8 px.

## Interação

- A ação primária é sólida e a secundária, contornada. Mantenha links reconhecíveis e alvos de pelo menos 44 × 44 px.
- Use foco visível de 2 px. Em `main`, o contorno fica dentro da área de conteúdo para evitar cortes nas bordas da tela.
- As cores mudam imediatamente para preservar o contraste na troca de tema. A transição de 180 ms atua na distância do sublinhado. Com movimento reduzido, desative a transição e a rolagem suave.
