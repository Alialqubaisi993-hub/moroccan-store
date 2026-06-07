import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useCart } from '../CartContext'
import CartDrawer from './CartDrawer'
import './Navbar.css'

export default function Navbar() {
  const { count } = useCart()
  const [cartOpen, setCartOpen] = useState(false)
  const navigate = useNavigate()

  return (
    <>
      <nav className="navbar">
        <Link to="/" className="nav-logo">زهرة المغرب</Link>
        <ul className="nav-links">
          <li><Link to="/">المنتجات</Link></li>
          <li><Link to="/admin">لوحة التحكم</Link></li>
        </ul>
        <button className="nav-cart" onClick={() => setCartOpen(true)}>
          🛒 السلة
          {count > 0 && <span className="cart-count">{count}</span>}
        </button>
      </nav>
      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />
    </>
  )
}
