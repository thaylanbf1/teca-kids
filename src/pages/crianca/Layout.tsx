import { Outlet } from 'react-router'
import { BarraCrianca } from '../../components/BarraCrianca'

export function LayoutCrianca() {
  return (
    <>
      <BarraCrianca />
      <main className="mx-auto max-w-[1024px] px-12 pt-8 pb-12">
        <Outlet />
      </main>
    </>
  )
}
