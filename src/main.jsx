import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

// routers configuration
import { RouterProvider } from 'react-router-dom'
// import { configRouters } from './routes/configRouters.jsx'
import { publicRouter } from './routes/public.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode >
    <RouterProvider router={publicRouter} />
  </StrictMode>,
)
