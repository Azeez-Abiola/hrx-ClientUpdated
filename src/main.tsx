import { StrictMode } from 'react';
import { Provider } from './components/ui/provider.tsx';
import { createBrowserRouter, RouterProvider } from 'react-router';
import { createRoot } from 'react-dom/client';
import routes from './routing/router.tsx';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import './index.css';
import { ToasterHost } from './components/ui/toast.tsx';
import NetworkListener from './components/system/network-listener.tsx';

const queryClient = new QueryClient();
const router = createBrowserRouter(routes);

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Provider>
      <QueryClientProvider client={queryClient}>
        <ToasterHost />
        <NetworkListener />
        <RouterProvider router={router} />
      </QueryClientProvider>
    </Provider>
  </StrictMode>,
);