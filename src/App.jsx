import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Navbar from './components/Navbar/Navbar'
import Home from './pages/homepage/Homepage'
import About from './pages/about/About'
import Contact from './pages/Contact/Contact'
import Portfolio from './pages/portfolio/Portfolio'


import { BrowserRouter, Route, Routes } from 'react-router'

function App() {
  

  return (
    <>
      
      <BrowserRouter>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/about' element={<About/>}/>
        <Route path='/portfolio' element={<Portfolio/>}/>
        <Route path='/contact' element={<Contact/>}/>
      </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
