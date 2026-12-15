# Engineering Editorial — Design System v1.0

## Propósito
Identidade do portfolio-shell: minimalismo editorial, precisão técnica, sobriedade e manutenção simples. A tipografia e o conteúdo são protagonistas. Evitar estética de terminal, neon, gradientes, glassmorphism, sombras decorativas, excesso de badges e animações.

## Tokens semânticos
Centralizar em CSS Custom Properties; componentes consomem tokens, não valores de paleta nem condicionais de tema.

| Token | Light | Dark |
|---|---|---|
| --color-bg | #FAFAF8 | #101113 |
| --color-surface | #FFFFFF | #191B1F |
| --color-border | #E2E2DE | #2D3036 |
| --color-text | #202124 | #F4F4F5 |
| --color-text-secondary | #555960 | #A1A1AA |
| --color-text-muted | #71757D | #85858E |
| --color-accent | #A26316 | #E9A23B |
| --color-accent-subtle | #F7EDDD | #30271C |
| --color-action-bg | #242528 | #E9A23B |
| --color-action-text | #FFFFFF | #101113 |

Âmbar reservado a marca, metadados, pequenos detalhes, foco e ação principal no dark. Bordas decorativas não substituem indicadores de foco ou limites essenciais de controles. Status deve conter texto, não depender de cor. Validar contraste de todas as combinações reais, inclusive hover, foco e superfícies tingidas; ajustar tokens se necessário e documentar. WCAG 2.2 AA: texto comum 4,5:1; texto grande e indicadores não textuais essenciais 3:1.

## Tipografia
Geist para interface, JetBrains Mono para numeração, tecnologias e datas. Hospedar WOFF2 localmente, com licença correspondente, font-display: swap e fallbacks system-ui/sans-serif e monospace. Garantir caracteres pt-BR; evitar carregar pesos não utilizados.

| Uso | Tamanho | Peso | Line-height sugerido |
|---|---|---|---|
| H1 | 36–56px fluido | 600 | 1.1 |
| H2 | 26–32px fluido | 600 | 1.2 |
| H3 | 18–22px | 600 | 1.35 |
| Subtítulo | 18–24px | 400 | 1.4 |
| Corpo | 16px | 400 | 1.65 |
| Secundário | 14px | 400 | 1.5 |
| Metadados | 12–13px | 400–500 | 1.5 |

Usar rem e clamp quando apropriado; não impedir zoom. Maiúsculas apenas em rótulos breves.

## Layout
- Container máximo existente: 72rem; preservar margem lateral fluida.
- Largura de leitura: cerca de 65ch.
- Escala de espaçamento: 4, 8, 12, 16, 24, 32, 48, 64, 80, 96px (preferir rem). Nomear tokens de forma consistente; aproveitar os existentes.
- Seções: 64–96px; cards: gap 16–24px. Reduzir no mobile quando necessário.
- Bordas 1px, raios 4px e 8px, sem sombras por padrão.
- Transições discretas de 180ms; desativar movimentos não essenciais com prefers-reduced-motion.
- Áreas de interação de pelo menos 44px, foco visível e sem recortes.

## Temas
Preferência do sistema na primeira visita, escolha manual persistida localmente. Controle acessível com estado/nome compreensível e possibilidade de retornar ao modo sistema. CSS deve funcionar sem JavaScript com preferência do sistema. Aplicar tema persistido antes da primeira pintura quando viável, sem comprometer CSP, prerender ou hidratação. Acesso a window, localStorage e matchMedia somente em contexto apropriado de navegador, com fallback em caso de indisponibilidade. Não alterar a estrutura inicial do DOM conforme o tema de forma incompatível com hidratação. Sincronizar color-scheme e theme-color quando aplicável.

## Componentes e estados
Marca ac. com ponto âmbar; link ao topo com nome acessível completo. Ação primária sólida, secundária contornada; links textuais claramente identificáveis. Cards de projeto com borda, mídia, status textual, título, descrição, tecnologias e links. SVGs simples para poucos ícones, sem instalar biblioteca; ícones decorativos ocultos de tecnologias assistivas. Estados normal, hover, focus-visible e active coerentes; não depender de hover.

## Implementação
Preservar SCSS local dos componentes e estilos globais compartilhados. Separar tokens, tipografia e base somente se melhorar legibilidade. Não introduzir framework CSS, biblioteca de UI, abstrações genéricas ou dependências desnecessárias. Este documento define intenção visual; UI_SPECIFICATION.md define composição. Mudanças relevantes devem ser documentadas.
