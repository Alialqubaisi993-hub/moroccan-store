import React from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import './Success.css'

export default function Success() {
  const navigate = useNavigate()
  const { state } = useLocation()

  return (
    <div className="success-page">
      <div className="success-card">
        <div className="success-icon">✓</div>
        <h1>تم استلام طلبك!</h1>
        <p>شكراً لطلبك من زهرة المغرب. سنتواصل معك قريباً لتأكيد التوصيل.</p>
        {state?.orderId && (
          <p className="order-id">رقم الطلب: <strong>{state.orderId.slice(0, 8).toUpperCase()}</strong></p>
        )}
        <button onClick={() => navigate('/')} className="home-btn">← العودة للمتجر</button>
      </div>
    </div>
  )
}
