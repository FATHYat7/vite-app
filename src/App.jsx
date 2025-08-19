import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

import Home from './Components/Home/Home.jsx'
import About from './components/About/About.jsx'
import Gallery from './components/Gallery/Gallery.jsx'
import Navbar from './components/Navbar/Navbar.jsx'
import { createBrowserRouter } from 'react-router-dom'
import Contact from './components/Contact/Contact.jsx'
import Portfolo from './components/Portfolo/Portfolo.jsx'
import Layout from './components/Layout/Layout.jsx'
import { RouterProvider } from "react-router-dom";
import Notfound from './components/Notfound/Notfound.jsx'


 const routers = createBrowserRouter([
  {
    path: '/',element: <Layout />,children: [
      { index: true, element: <Home /> },
      { path: '/about', element: <About /> },
      { path: '/portfolo', element: <Portfolo /> },
      { path: '/contact', element: <Contact /> },
       { path: '*', element: <Notfound /> },
    ]
  }
]);





function App() {
  const [count, setCount] = useState(0)

  return (
    <>

   <RouterProvider router={routers} />

   
    </>
  )
}

export default App
