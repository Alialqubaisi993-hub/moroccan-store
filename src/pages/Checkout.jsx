import React, { useState } from 'react'
import { useCart } from '../CartContext'
import { supabase } from '../supabase'
import { useNavigate } from 'react-router-dom'
import './Checkout.css'

export default function Checkout() {
  const { cart, total, clearCart } = useCart()
  const navigate = useNavigate()
  const [form, setForm] = useState({ name: '', phone: '', address: '' })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!form.name || !form.phone || !form.address) {
      setError('يرجى ملء جميع الحقول')
      return
    }
    setLoading(true)
    setError('')

    const { data: order, error: orderErr } = await supabase
      .from('orders')
      .insert({ customer_name: form.name, customer_phone: form.phone, customer_address: form.address, total })
      .select()
      .single()

    if (orderErr) { setError('حدث خطأ، يرجى المحاولة مرة أخرى'); setLoading(false); return }

    const items = cart.map(i => ({
      order_id: order.id,
      product_id: i.id,
      product_name: i.name,
      price: i.price,
      quantity: i.qty
    }))

    await supabase.from('order_items').insert(items)

    clearCart()
    navigate('/success', { state: { orderId: order.id } })
  }

  if (cart.length === 0) {
    return (
      <div className="checkout-empty">
        <p>سلتك فارغة!</p>
        <button onClick={() => navigate('/')} className="back-btn">← رجوع للمتجر</button>
      </div>
    )
  }

  return (
    <div className="checkout-page">
      <div className="checkout-container">
        <h1>إتمام الطلب</h1>

        <div className="checkout-grid">
          <div className="checkout-form-section">
            <h2>بيانات التوصيل</h2>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>الاسم الكامل</label>
                <input type="text" placeholder="اسمك" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
              </div>
              <div className="form-group">
                <label>رقم الهاتف</label>
                <input type="tel" placeholder="+971 50 000 0000" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} />
              </div>
              <div className="form-group">
                <label>العنوان</label>
                <textarea placeholder="المدينة، المنطقة، الشارع..." value={form.address} onChange={e => setForm({ ...form, address: e.target.value })} rows={3} />
              </div>
              {error && <div className="error-msg">{error}</div>}
              <button type="submit" className="submit-btn" disabled={loading}>
                {loading ? 'جاري إرسال الطلب...' : `تأكيد الطلب — ${total.toFixed(2)} د.إ`}
              </button>
            </form>
          </div>

          <div className="order-summary">
            <h2>ملخص الطلب</h2>
            {cart.map(item => (
              <div key={item.id} className="summary-item">
                <span>{item.image_emoji} {item.name} × {item.qty}</span>
                <span>{(item.price * item.qty).toFixed(2)} د.إ</span>
              </div>
            ))}
            <div className="summary-total">
              <span>المجموع</span>
              <span>{total.toFixed(2)} د.إ</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
