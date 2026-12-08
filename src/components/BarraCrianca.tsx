import { BookOpen, Home, Star } from 'lucide-react'
import { Link, NavLink } from 'react-router'

const ABAS = [
  { para: '/crianca/estante', rotulo: 'Livros', icone: BookOpen },
  { para: '/crianca/incentivo', rotulo: 'Incentivo', icone: Star },
]

/** Barra da criança (84px) — abas Livros / Incentivo */
export function BarraCrianca() {
  return (
    <header className="sticky top-0 z-10 h-21 bg-creme shadow-cartao">
      <div className="mx-auto flex h-full max-w-[1024px] items-center justify-between px-12">
        <Link
          to="/"
          className="flex min-h-12 items-center gap-2 rounded-pilula px-3 font-titulo text-lg font-semibold focus-visible:outline-4 focus-visible:outline-tinta"
        >
          <Home className="size-6" strokeWidth={2.2} aria-hidden="true" />
          Início
        </Link>

        <nav aria-label="Seções da criança" className="flex gap-3">
          {ABAS.map(({ para, rotulo, icone: Icone }) => (
            <NavLink
              key={para}
              to={para}
              className={({ isActive }) =>
                `flex min-h-12 items-center gap-2 rounded-pilula border-[3px] px-5 font-titulo text-lg font-semibold transition-colors focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-tinta ${
                  isActive ? 'border-tinta bg-sol' : 'border-transparent hover:bg-fundo'
                }`
              }
            >
              <Icone className="size-5" strokeWidth={2.2} aria-hidden="true" />
              {rotulo}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  )
}
