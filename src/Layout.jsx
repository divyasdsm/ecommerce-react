import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import Products from './pages/Products'
import About from './pages/About'
import Header from './components/Header'


function Layout() {
  return (
    <div>
        <BrowserRouter>
        <Header />
        <Routes>
            <Route path='/' element={<Home />} />
            <Route path='/products' element={<Products />} />
            <Route path='/about' element={<About/>} />
        </Routes>
        </BrowserRouter>
    </div>
  )
}

export default Layout