import { createBrowserRouter } from 'react-router-dom'
import { Landing } from '../pages/Landing'
import { Dashboard } from '../pages/Dashboard'
import { Preview } from '../pages/Preview'
import { Blog } from '../pages/Blog'
import { NotFound } from '../pages/NotFound'

export const router = createBrowserRouter([
  { path: '/', element: <Landing /> },
  { path: '/dashboard', element: <Dashboard /> },
  { path: '/preview/:buildId', element: <Preview /> },
  { path: '/blog', element: <Blog /> },
  { path: '*', element: <NotFound /> }
])
