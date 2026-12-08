import { EmptyState } from '@chakra-ui/react'
import { useSearchParams } from 'react-router'
import { EstanteVaziaDecor } from '../../components/decor/Decor'
import { FiltroFaixa } from '../../components/FiltroFaixa'
import { CartaoLivroCrianca } from '../../components/livro'
import { FAIXAS, isFaixa, LIVROS, livrosPorFaixa, type Faixa } from '../../data/books'

const contagem = (n: number) => `${n} ${n === 1 ? 'livro' : 'livros'}`

function FaixaEstante({ faixa, rotulo }: { faixa: Faixa; rotulo: string }) {
  const livros = livrosPorFaixa(faixa)
  if (livros.length === 0) return null
  return (
    <section aria-labelledby={`faixa-${faixa}`}>
      <div className="mb-3 flex items-center gap-3">
        <h2 id={`faixa-${faixa}`} className="text-2xl">
          {rotulo}
        </h2>
        <span className="rounded-pilula bg-creme px-3 py-0.5 text-sm font-semibold text-tinta-suave">
          {contagem(livros.length)}
        </span>
      </div>
      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {livros.map((livro) => (
          <li key={livro.id}>
            <CartaoLivroCrianca livro={livro} />
          </li>
        ))}
      </ul>
    </section>
  )
}

/** C02 Estante da criança (+ C02b–d filtradas, C02e vazia) */
export function Estante() {
  const [params, setParams] = useSearchParams()
  const valor = params.get('faixa')
  const faixa = isFaixa(valor) ? valor : null

  const faixasVisiveis = FAIXAS.filter((f) => !faixa || f.id === faixa)
  const vazia = faixasVisiveis.every((f) => livrosPorFaixa(f.id, LIVROS).length === 0)

  return (
    <>
      <header>
        <h1 className="text-4xl">Estante de livros</h1>
        <p className="mt-1 text-lg text-tinta-suave">Escolha um livro para ler.</p>
      </header>

      <div className="mt-6">
        <FiltroFaixa valor={faixa} aoMudar={(f) => setParams(f ? { faixa: f } : {})} />
      </div>

      {vazia ? (
        <EmptyState.Root className="mt-10">
          <EmptyState.Content className="flex flex-col items-center gap-3 text-center">
            <EstanteVaziaDecor className="w-40" />
            <EmptyState.Title className="font-titulo text-2xl font-bold">
              Ainda não há livros aqui.
            </EmptyState.Title>
            <EmptyState.Description className="text-lg text-tinta-suave">
              Logo chegam histórias novas. Volte depois!
            </EmptyState.Description>
          </EmptyState.Content>
        </EmptyState.Root>
      ) : (
        <div className="mt-8 flex flex-col gap-8">
          {faixasVisiveis.map((f) => (
            <FaixaEstante key={f.id} faixa={f.id} rotulo={f.rotulo} />
          ))}
        </div>
      )}
    </>
  )
}
