import { Frase } from '../../components/Frase'
import { CapaLivro, InfoLivro, TagFaixa } from '../../components/livro'
import { Medalha } from '../../components/Medalha'
import { destaqueDoMes, maisLidos, rotuloFaixa, sugestoesPorFaixa } from '../../data/books'

const cartao = 'rounded-cartao bg-creme p-6 shadow-cartao'

/** C09 Incentivo à leitura (criança) */
export function Incentivo() {
  const ranking = maisLidos(3)
  const destaque = destaqueDoMes()
  const sugestoes = sugestoesPorFaixa()

  return (
    <>
      <header>
        <h1 className="text-4xl">Incentivo à leitura</h1>
        <p className="mt-1 text-lg text-tinta-suave">Veja o que a turma está lendo e escolha o próximo!</p>
      </header>

      <div className="mt-6 grid gap-6 md:grid-cols-[3fr_2fr]">
        <section aria-labelledby="mais-lidos" className={cartao}>
          <h2 id="mais-lidos" className="text-2xl">
            Mais lidos
          </h2>
          <ol className="mt-4 flex flex-col gap-4">
            {ranking.map((livro, i) => (
              <li key={livro.id} className="flex items-center gap-4">
                <Medalha posicao={(i + 1) as 1 | 2 | 3} />
                <CapaLivro faixa={livro.faixa} />
                <InfoLivro livro={livro} />
              </li>
            ))}
          </ol>
        </section>

        {destaque && (
          <section aria-labelledby="destaque" className={`${cartao} flex flex-col items-center bg-sol text-center`}>
            <h2 id="destaque" className="text-2xl">
              Destaque do mês
            </h2>
            <div className="mt-4">
              <CapaLivro faixa={destaque.faixa} grande />
            </div>
            <p className="mt-4 font-titulo text-xl font-bold">{destaque.titulo}</p>
            <p className="text-tinta-suave">de {destaque.autor}</p>
            {destaque.frase && <p className="mt-3 font-semibold">{destaque.frase}</p>}
          </section>
        )}
      </div>

      <section aria-labelledby="sugestoes" className="mt-8">
        <h2 id="sugestoes" className="text-2xl">
          Sugestões por idade
        </h2>
        <ul className="mt-4 grid gap-5 sm:grid-cols-3">
          {sugestoes.map(({ faixa, livro }) => (
            <li key={faixa} className={`${cartao} flex flex-col gap-3`}>
              <TagFaixa faixa={faixa} />
              {livro ? (
                <div className="flex items-center gap-4">
                  <CapaLivro faixa={faixa} />
                  <InfoLivro livro={livro} />
                </div>
              ) : (
                <p className="text-tinta-suave">Sem livros de {rotuloFaixa(faixa)} ainda.</p>
              )}
            </li>
          ))}
        </ul>
      </section>

      <div className="mt-8 flex flex-wrap gap-4">
        <Frase>Cada página é uma aventura.</Frase>
        <Frase>Um livro por vez, sem pressa.</Frase>
      </div>
    </>
  )
}
