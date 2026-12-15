# Orientações para agentes — portfolio-shell

Priorize a manutenção por uma única pessoa. Limite as mudanças ao pedido e sinalize oportunidades fora do escopo sem implementá-las.

## Ao modificar o projeto

- Preserve Angular standalone, navegação por âncoras, pré-renderização estática, hidratação e SCSS.
- Mantenha o conteúdo estático junto aos componentes. Prefira recursos nativos. Novas rotas, abstrações, CMS, bibliotecas de ícones ou frameworks como PrimeNG e Tailwind exigem necessidade demonstrada e aprovação prévia.
- Antes de alterar a interface, leia o [sistema de design](docs/DESIGN_SYSTEM.md) e a [especificação da interface](docs/UI_SPECIFICATION.md). Reutilize tokens e estilos compartilhados. Mantenha a composição no SCSS local.
- Preserve acessibilidade, SEO, links e conteúdo real. Não invente experiências, tecnologias, imagens ou URLs.

## Antes de entregar

- Atualize a documentação afetada por mudanças relevantes.
- Execute as verificações pertinentes do [README](README.md) e informe resultados, desvios e limitações. Não enfraqueça testes nem aumente budgets para acomodar alterações.
- Preserve o trabalho existente. Só faça commit, push, merge ou publicação com autorização explícita.
