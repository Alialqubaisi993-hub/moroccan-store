import React from 'react'
import { Routes, Route } from 'react-router-dom'
import { CartProvider } from './CartContext'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import Checkout from './pages/Checkout'
import Success from './pages/Success'
import Admin from './pages/Admin'

export default function App() {
  return (
    <CartProvider>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/success" element={<Success />} />
        <Route path="/admin" element={<Admin />} />
      </Routes>
    </CartProvider>
  )
}
