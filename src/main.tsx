import { StrictMode } from 'react'
import { Provider } from './components/ui/provider.tsx'
import { createBrowserRouter, RouterProvider } from 'react-router'
import { createRoot } from 'react-dom/client'
import './index.css'
import routes from './routing/router.tsx'

const router = createBrowserRouter(routes)

createRoot(document.getElementById('root')!).render(
  <StrictMode>
      <Provider> 
        <RouterProvider router={router} />
      </Provider>
  </StrictMode>,
)
