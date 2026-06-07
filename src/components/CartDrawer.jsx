import React from 'react'
import { useCart } from '../CartContext'
import { useNavigate } from 'react-router-dom'
import './CartDrawer.css'

export default function CartDrawer({ open, onClose }) {
  const { cart, removeFromCart, updateQty, total } = useCart()
  const navigate = useNavigate()

  const handleCheckout = () => {
    onClose()
    navigate('/checkout')
  }

  return (
    <>
      <div className={`overlay ${open ? 'open' : ''}`} onClick={onClose} />
      <div className={`cart-drawer ${open ? 'open' : ''}`}>
        <div className="cart-head">
          <h3>🛒 سلة التسوق</h3>
          <button className="close-btn" onClick={onClose}>✕</button>
        </div>
        <div className="cart-body">
          {cart.length === 0 ? (
            <div className="cart-empty">🛒<br /><br />سلتك فارغة</div>
          ) : (
            cart.map(item => (
              <div key={item.id} className="cart-item">
                <div className="cart-item-emoji">{item.image_emoji}</div>
                <div className="cart-item-info">
                  <div className="cart-item-name">{item.name}</div>
                  <div className="cart-item-price">{item.price} د.إ</div>
                  <div className="cart-item-qty">
                    <button onClick={() => updateQty(item.id, item.qty - 1)}>−</button>
                    <span>{item.qty}</span>
                    <button onClick={() => updateQty(item.id, item.qty + 1)}>+</button>
                  </div>
                </div>
                <button className="cart-item-remove" onClick={() => removeFromCart(item.id)}>✕</button>
              </div>
            ))
          )}
        </div>
        {cart.length > 0 && (
          <div className="cart-foot">
            <div className="cart-total">
              <span>المجموع</span>
              <span>{total.toFixed(2)} د.إ</span>
            </div>
            <button className="checkout-btn" onClick={handleCheckout}>إتمام الطلب ←</button>
          </div>
        )}
      </div>
    </>
  )
}
