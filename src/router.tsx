import { createBrowserRouter, Navigate } from 'react-router'
import { Estante } from './pages/crianca/Estante'
import { Incentivo } from './pages/crianca/Incentivo'
import { LayoutCrianca } from './pages/crianca/Layout'
import { Inicio } from './pages/Inicio'

export const router = createBrowserRouter([
  { path: '/', element: <Inicio /> },
  {
    path: '/crianca',
    element: <LayoutCrianca />,
    children: [
      { index: true, element: <Navigate to="estante" replace /> },
      { path: 'estante', element: <Estante /> },
      { path: 'incentivo', element: <Incentivo /> },
    ],
  },
  { path: '*', element: <Navigate to="/" replace /> },
])
