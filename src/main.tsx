import { RouterProvider } from 'react-router-dom'
import { createRoot } from 'react-dom/client'
import './index.css'
import routes, { App } from './App.tsx'
const root=createRoot(document.getElementById("root")!);
root.render(
  <>
  <RouterProvider router={routes}/> 
  </>
)