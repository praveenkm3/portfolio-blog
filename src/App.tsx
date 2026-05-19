import { createBrowserRouter } from 'react-router';
import ProjectSingle from './single/ProjectSingle.tsx';
import './App.css'
import Navbar from './components/Navbar';
import Home from './components/Home';
import About from './components/About.tsx';
import Projects from './components/Projects.tsx';

const routes=createBrowserRouter([
  {
    path:'/',
    element:<App/>
  },
  {
    path:"/projects/:id",
    element:<ProjectSingle/>
  },
  {
    path:"/about",
    element:<About/>
  },
  {
    path:'/Projects',
    element:<Projects/>
  }
])



export function App() {
  return (
    <>
    <Navbar/>
    <Home/>
    </>
  )
}

export default routes;
