# Monster Hunter World Wiki

Projeto em desenvolvimento de uma wiki visual e interativa inspirada em Monster Hunter: World e Iceborne.

A ideia e construir uma experiencia de consulta para jogadores, reunindo monstros, equipamentos, materiais, quests, localidades e guias em uma interface com visual proximo ao universo do jogo.

## Status

Em desenvolvimento.

O projeto ja possui uma primeira versao navegavel com hero animado, area inicial, busca visual, filtros por conteudo, cards de categorias, modal de monstros, seletor de armas e uma proposta inicial de estrutura de dados para Firebase.

## Funcionalidades Atuais

- Hero com slides e transicoes visuais.
- Layout inspirado em wiki/game database.
- Busca por monstros, tipos, habitats e elementos.
- Filtro entre Base Game, Iceborne e conteudo completo.
- Cards de categorias para monstros, armas, armaduras, itens, quests, mapas e guias.
- Modal de detalhes para monstros com fraquezas, drops, quests e notas.
- Painel de armas com progressao de arvore.
- Estrutura inicial de colecoes pensada para Firebase.
- Responsividade inicial para desktop, tablet e mobile.

## Tecnologias

- React
- TypeScript
- Vite
- CSS
- Lucide React
- Firebase, planejado para persistencia e organizacao dos dados

## Roadmap

- Conectar os dados mockados ao Firebase.
- Criar paginas/rotas individuais para monstros, armas, armaduras, itens e quests.
- Expandir o banco de dados com mais criaturas, equipamentos e materiais.
- Melhorar filtros avancados por elemento, rank, localizacao e raridade.
- Criar sistema de favoritos ou lista de preparacao de cacada.
- Refinar acessibilidade, performance e experiencia mobile.
- Publicar uma versao online para demonstracao.

## Como Rodar Localmente

```bash
npm install
npm run dev
```

Para gerar uma build de producao:

```bash
npm run build
```

## Scripts

- `npm run dev`: inicia o servidor de desenvolvimento.
- `npm run build`: compila TypeScript e gera a build com Vite.
- `npm run lint`: executa o ESLint.
- `npm run preview`: abre uma previa local da build.

## Observacao

Este e um projeto fan-made criado para fins de estudo e portfolio. Monster Hunter, Monster Hunter: World, Iceborne e os materiais relacionados pertencem a Capcom.
