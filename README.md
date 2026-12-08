# Teca Kids — Front-end

Interface da biblioteca infantil **Cantinho da Leitura**, baseada no protótipo do Figma.
Por enquanto implementa a visão da criança: tela inicial, estante de livros e incentivo à leitura.

## Tecnologias

- [React 19](https://react.dev) + [TypeScript](https://www.typescriptlang.org) + [Vite](https://vite.dev)
- [Tailwind CSS v4](https://tailwindcss.com): estilos e tokens de design
- [Chakra UI v3](https://chakra-ui.com): componentes
- [React Router](https://reactrouter.com): rotas
- [Lucide](https://lucide.dev): ícones (provisórios)
- Fontes Baloo 2 e Quicksand via [Fontsource](https://fontsource.org)

## Como rodar

Requisito: Node.js 20.19+ ou 22.12+ (exigência do Vite).

```bash
npm install
npm run dev
```

Acesse http://localhost:5173.

| Script            | O que faz                         |
| ----------------- | --------------------------------- |
| `npm run dev`     | Servidor de desenvolvimento       |
| `npm run build`   | Checa tipos e gera build em `dist/` |
| `npm run preview` | Serve o build localmente          |
| `npm run lint`    | Roda o ESLint                     |

## Rotas

| Rota                           | Tela                                   |
| ------------------------------ | -------------------------------------- |
| `/`                            | Início: escolha "Sou criança" / "Sou bibliotecário" |
| `/crianca/estante`             | Estante de livros                      |
| `/crianca/estante?faixa=3-5`   | Estante filtrada (`3-5`, `6-8`, `9-12`) |
| `/crianca/incentivo`           | Incentivo à leitura                    |

A área do bibliotecário ainda não foi implementada.

## Estrutura

```
src/
  main.tsx            Entrada: fontes, Chakra Provider e rotas
  router.tsx          Definição das rotas
  index.css           Tailwind + @theme (cores, fontes, raios, sombra)
  theme/system.ts     Tema do Chakra, ligado às variáveis do @theme
  data/books.ts       Livros mock e funções de consulta
  components/         Componentes reutilizáveis (barra, cartões, filtro, tags...)
  pages/              Telas (Inicio, crianca/Estante, crianca/Incentivo)
```

## Design system

As cores e fontes ficam definidas uma única vez no `@theme` de [`src/index.css`](src/index.css).
Elas geram classes do Tailwind (`bg-menta`, `text-tinta`, `font-titulo`, `rounded-cartao`...)
e também são usadas pelo tema do Chakra, em [`src/theme/system.ts`](src/theme/system.ts).

| Token         | Cor       | Uso                          |
| ------------- | --------- | ---------------------------- |
| `fundo`       | `#f5ebdd` | Fundo da página              |
| `creme`       | `#fff8ee` | Cartões e superfícies claras |
| `tinta`       | `#5b4636` | Títulos, contornos, ícones   |
| `tinta-suave` | `#7a6352` | Subtítulos e descrições      |
| `menta`       | `#d6ead0` | Destaques verdes             |
| `ceu`         | `#d3e0f2` | Destaques azuis              |
| `pessego`     | `#f9d5c7` | Destaques rosados            |
| `lavanda`     | `#e3d4f0` | Destaques lilás              |
| `sol`         | `#f7e3a3` | Seleção, estrelas, logo      |
| `coral`       | `#f2c1b6` | Coração                      |

Para mudar uma cor, edite só o `@theme`.

## Dados

Os livros vêm de um mock em [`src/data/books.ts`](src/data/books.ts). Quando houver API,
basta trocar a origem dos dados mantendo o tipo `Book`.

## Pendências

- Confirmar no Figma as cores inferidas (filtro selecionado, tags de faixa, medalhas).
- Trocar os ícones do Lucide pelos SVGs exportados do Figma.
- Implementar a área do bibliotecário.
