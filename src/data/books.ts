export type Faixa = '3-5' | '6-8' | '9-12'

export interface Book {
  id: string
  titulo: string
  autor: string
  faixa: Faixa
  /** Quantas vezes foi emprestado — define o ranking "Mais lidos". */
  leituras: number
  destaqueDoMes?: boolean
  /** Frase curta exibida no "Destaque do mês". */
  frase?: string
}

export const FAIXAS: { id: Faixa; rotulo: string }[] = [
  { id: '3-5', rotulo: '3 a 5 anos' },
  { id: '6-8', rotulo: '6 a 8 anos' },
  { id: '9-12', rotulo: '9 a 12 anos' },
]

export const rotuloFaixa = (faixa: Faixa) =>
  FAIXAS.find((f) => f.id === faixa)!.rotulo

export const isFaixa = (valor: string | null): valor is Faixa =>
  FAIXAS.some((f) => f.id === valor)

// Mock com os livros do protótipo. Autores ausentes no Figma foram preenchidos.
export const LIVROS: Book[] = [
  { id: 'sapo-cantor', titulo: 'O Sapo Cantor', autor: 'Leo Prado', faixa: '3-5', leituras: 12 },
  { id: 'lua-sonolenta', titulo: 'A Lua Sonolenta', autor: 'Bia Souza', faixa: '3-5', leituras: 9 },
  { id: 'cores-do-ceu', titulo: 'Cores do Céu', autor: 'Ana Luz', faixa: '3-5', leituras: 6 },
  { id: 'dragao-gentil', titulo: 'O Dragão Gentil', autor: 'Caio Reis', faixa: '6-8', leituras: 18 },
  { id: 'casa-na-arvore', titulo: 'Casa na Árvore', autor: 'Lia Mendes', faixa: '6-8', leituras: 8 },
  { id: 'viagem-a-lua', titulo: 'Viagem à Lua', autor: 'Rui Costa', faixa: '6-8', leituras: 15 },
  { id: 'farol-secreto', titulo: 'O Farol Secreto', autor: 'Nina Faro', faixa: '9-12', leituras: 7 },
  {
    id: 'mapas-e-piratas',
    titulo: 'Mapas e Piratas',
    autor: 'Davi Rocha',
    faixa: '9-12',
    leituras: 10,
    destaqueDoMes: true,
    frase: 'Siga o mapa e boa viagem!',
  },
  { id: 'ilha-dos-sonhos', titulo: 'Ilha dos Sonhos', autor: 'Clara Dias', faixa: '9-12', leituras: 5 },
]

export const livrosPorFaixa = (faixa: Faixa, livros = LIVROS) =>
  livros.filter((l) => l.faixa === faixa)

export const maisLidos = (quantidade = 3, livros = LIVROS) =>
  [...livros].sort((a, b) => b.leituras - a.leituras).slice(0, quantidade)

export const destaqueDoMes = (livros = LIVROS) =>
  livros.find((l) => l.destaqueDoMes)

/** Uma sugestão por faixa, que não esteja entre os mais lidos nem seja o destaque. */
export const sugestoesPorFaixa = (livros = LIVROS) => {
  const usados = new Set([
    ...maisLidos(3, livros).map((l) => l.id),
    destaqueDoMes(livros)?.id,
  ])
  return FAIXAS.map(({ id }) => {
    const daFaixa = livrosPorFaixa(id, livros)
    return {
      faixa: id,
      livro: daFaixa.find((l) => !usados.has(l.id)) ?? daFaixa[0],
    }
  })
}
