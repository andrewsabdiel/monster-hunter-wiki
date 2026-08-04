# Plano de acao - Monster Hunter World Wiki

## Objetivo

Transformar o projeto de uma demonstracao visual em uma wiki navegavel, pesquisavel e preparada para crescer sem concentrar toda a aplicacao em um unico arquivo.

## Prototipos criados

Os tres fluxos prioritarios podem ser acessados em `/#prototypes`:

1. **Archive Search**: busca global, filtros, contagem de resultados, cards informativos e estado vazio.
2. **Monster Page**: cabecalho editorial, dados de ecologia, fraquezas, partes quebraveis, recompensas e acao para preparar a cacada.
3. **Hunt Planner**: checklist, equipamento recomendado, refeicao, itens e ponto de partida.

Esses prototipos validam hierarquia, densidade de informacao, interacao e responsividade antes da implementacao definitiva.

## Fase 1 - Fundacao tecnica

**Prioridade:** critica
**Estimativa:** 2 a 3 dias

- Separar `App.tsx` em componentes de layout, home, database, modais e rodape.
- Mover tipos e dados mockados para `src/types` e `src/data`.
- Adicionar rotas reais para categorias e paginas de detalhe.
- Definir IDs estaveis para monstros, armas, materiais, quests e localidades.
- Criar estados padrao de carregamento, erro, vazio e conteudo indisponivel.

**Pronto quando:** nenhuma pagina depende de abrir um modal a partir da home e os dados nao ficam declarados dentro do componente principal.

## Fase 2 - Nucleo da wiki

**Prioridade:** alta
**Estimativa:** 4 a 6 dias

- Implementar a busca global prototipada com filtros combinaveis.
- Criar pagina de listagem de monstros.
- Criar pagina individual de monstro usando o prototipo como base.
- Tornar categorias nao implementadas explicitamente indisponiveis ou remove-las temporariamente.
- Conectar monstros, materiais, quests e localidades por IDs.

**Pronto quando:** o usuario encontra um monstro pela busca, abre sua pagina e navega para pelo menos uma quest e um material relacionado.

## Fase 3 - Conteudo e persistencia

**Prioridade:** alta
**Estimativa:** 5 a 8 dias

- Definir a fonte dos dados e revisar licenca/atribuicao.
- Popular o banco com um conjunto inicial consistente.
- Substituir mocks por um repositorio de dados isolado da interface.
- Implementar cache e evitar requisicoes repetidas.
- Adicionar validacao dos registros antes da publicacao.

**Pronto quando:** a interface funciona com dados persistidos e um registro invalido nao quebra a pagina.

## Fase 4 - Planejamento de cacada

**Prioridade:** media
**Estimativa:** 3 a 5 dias

- Implementar favoritos e lista de cacadas.
- Transformar o checklist prototipado em estado persistente.
- Relacionar fraquezas com armas, armaduras, itens e refeicoes recomendadas.
- Permitir multiplas listas sem exigir login inicialmente.

**Pronto quando:** o usuario salva um monstro, monta uma preparacao e recupera a lista ao reabrir o site.

## Fase 5 - Qualidade de producao

**Prioridade:** critica antes do deploy
**Estimativa:** 2 a 4 dias

- Converter imagens pesadas para WebP ou AVIF e gerar tamanhos responsivos.
- Aplicar carregamento tardio fora da primeira dobra.
- Garantir foco visivel, navegacao por teclado e gerenciamento de foco em dialogs.
- Respeitar `prefers-reduced-motion` em todas as animacoes.
- Revisar mobile em 360 px, tablet e desktop largo.
- Adicionar metadados sociais, favicon final, pagina 404 e analytics de privacidade adequada.

**Pronto quando:** build e lint passam, nao ha overflow horizontal, as imagens nao bloqueiam a pagina e os fluxos principais funcionam por teclado.

## Ordem recomendada

1. Fundacao tecnica.
2. Busca e pagina de monstro.
3. Dados persistidos.
4. Planejador de cacada.
5. Otimizacao e publicacao.

O erro seria conectar Firebase antes de estabilizar IDs, relacionamentos e rotas. Isso apenas transfere dados ainda mal definidos para um backend e torna a refatoracao mais cara.
