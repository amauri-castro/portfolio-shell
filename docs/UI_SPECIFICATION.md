# Portfolio Shell — UI Specification v1.0

Aplicar DESIGN_SYSTEM.md à SPA existente, sem novas rotas ou alteração de conteúdo factual. Esta especificação foi baseada no diagnóstico textual do repositório e no conceito visual aprovado, não em inspeção direta de screenshots ou código. Textos ilustrativos dos protótipos não substituem os textos atuais.

## Composição
Header → Hero → Projetos → Sobre → Experiência → Contato → Footer. Container comum de 72rem; divisores horizontais discretos entre seções. Numeração monoespaçada em âmbar junto ao título: 01 / Projetos, 02 / Sobre, 03 / Experiência, 04 / Contato. Numeração decorativa pode ser aria-hidden. Hero sem numeração.

## Header
Marca ac. à esquerda, ponto âmbar; nome acessível Amauri Castro, link ao topo. Navegação Projetos, Sobre, Experiência, Contato e controle de tema à direita. Preservar fragmentos. No mobile permitir quebra organizada; não criar menu complexo se a navegação couber. Evitar sobreposição e rolagem horizontal.

## Hero
Uma coluna, alinhada à esquerda, respiro vertical generoso. Rótulo curto de atuação, H1 com nome, subtítulo profissional, descrição breve, tecnologias quando já presentes ou coerentes com dados existentes, ações Explorar projetos e GitHub. Não usar foto, ilustração de programação, terminal, animação de digitação ou altura obrigatória de viewport. Preservar conteúdo e destinos reais; adaptar apenas a apresentação.

## Projetos
Grid de duas colunas quando houver espaço (referência: 48rem), uma coluna no mobile. Cards alinhados, mídia aproximadamente 16:9, padding 16–24px; ordem: mídia, status textual, título, descrição, tecnologias, ações. Links ao repositório e demo somente se existentes. Portfolio Shell: screenshot real do resultado, quando disponível. Estação Meteorológica: foto real ou diagrama fiel ao estado documentado do projeto, sem apresentar funcionalidades planejadas como implementadas. Preferir SVG estático simples para diagramas, com alternativa textual; se mídia indisponível, usar composição textual neutra sem inventar screenshots. Não tornar todo card clicável se houver múltiplos links.

## Sobre
Composição editorial: biografia em coluna principal, formação e cursos em coluna secundária, empilhadas em telas estreitas. Preservar todos os dados reais. Evitar muitos cards e caixas decorativas.

## Experiência
Lista cronológica, cargo, empresa, período e contribuições reais. Linha vertical fina opcional como elemento editorial. Sem carrossel, barras de habilidade ou métricas inventadas.

## Contato
Título claro, descrição existente e ações LinkedIn e GitHub. Encerramento com respiro. Não adicionar formulário, API ou serviço externo.

## Footer
Autor e ano conforme conteúdo existente; discreto, com divisor. Não acrescentar links ou informações fictícias.

## Responsividade e validação
Mobile-first; testar larguras 320, 375/390, 768, 1024 e 1440px como amostras, além de zoom e textos longos. Preservar skip link para main#main, hierarquia de títulos, artigos associados aos títulos, navegação por teclado, foco, links externos seguros e movimento reduzido. Se cabeçalho fixo for mantido, garantir que fragmentos e foco não fiquem encobertos. Verificar light/dark, preferência do sistema, troca manual, recarga, armazenamento indisponível, hidratação e ausência de flash perceptível de tema. Preservar SEO, manifesto, prerender e publicação estática. Adequar favicons e metadados de tema; atualizar imagem social apenas com asset real e verificável.

## Aceitação
- Aparência fiel à identidade Engineering Editorial em ambos os temas.
- Todas as seções e informações existentes preservadas, sem novas funcionalidades além do tema.
- Sem dependências de UI ou CSS e sem alterações arquiteturais desnecessárias.
- Sem overflow horizontal, clipping de foco ou erros de hidratação.
- Testes existentes mantidos ou atualizados justificadamente; build de produção e budgets preservados.
- Screenshots reais desktop/mobile em ambos os temas, se ambiente permitir; relatar limitações e verificações não executadas.
