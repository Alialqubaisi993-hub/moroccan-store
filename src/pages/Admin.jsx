import React, { useEffect, useState } from 'react'
import { supabase } from '../supabase'
import './Admin.css'

const EMOJIS = ['🧴','🌹','🫙','🌿','✨','🥥','🌺']

const emptyForm = { name: '', description: '', price: '', image_emoji: '🧴', badge: '', in_stock: true }

export default function Admin() {
  const [products, setProducts] = useState([])
  const [orders, setOrders] = useState([])
  const [form, setForm] = useState(emptyForm)
  const [loading, setLoading] = useState(false)
  const [tab, setTab] = useState('products')
  const [toast, setToast] = useState('')

  useEffect(() => {
    fetchProducts()
    fetchOrders()
  }, [])

  const fetchProducts = async () => {
    const { data } = await supabase.from('products').select('*').order('created_at', { ascending: false })
    if (data) setProducts(data)
  }

  const fetchOrders = async () => {
    const { data } = await supabase.from('orders').select('*, order_items(*)').order('created_at', { ascending: false })
    if (data) setOrders(data)
  }

  const showToast = (msg) => {
    setToast(msg)
    setTimeout(() => setToast(''), 2500)
  }

  const handleAdd = async (e) => {
    e.preventDefault()
    if (!form.name || !form.price) { showToast('⚠ أدخل الاسم والسعر'); return }
    setLoading(true)
    const { error } = await supabase.from('products').insert({
      name: form.name, description: form.description,
      price: parseFloat(form.price), image_emoji: form.image_emoji,
      badge: form.badge, in_stock: form.in_stock
    })
    if (!error) { showToast('✓ تمت إضافة المنتج'); setForm(emptyForm); fetchProducts() }
    else showToast('❌ حدث خطأ')
    setLoading(false)
  }

  const handleDelete = async (id) => {
    if (!confirm('حذف المنتج؟')) return
    await supabase.from('products').delete().eq('id', id)
    showToast('🗑 تم الحذف')
    fetchProducts()
  }

  const handleToggleStock = async (id, current) => {
    await supabase.from('products').update({ in_stock: !current }).eq('id', id)
    fetchProducts()
  }

  const handleOrderStatus = async (id, status) => {
    await supabase.from('orders').update({ status }).eq('id', id)
    fetchOrders()
  }

  const totalRevenue = orders.filter(o => o.status !== 'cancelled').reduce((s, o) => s + Number(o.total), 0)

  return (
    <div className="admin-page">
      <div className="admin-header">
        <h1>لوحة التحكم</h1>
        <p>إدارة المنتجات والطلبات</p>
      </div>

      {/* Stats */}
      <div className="admin-stats">
        <div className="stat-card">
          <div className="stat-num">{products.length}</div>
          <div className="stat-label">المنتجات</div>
        </div>
        <div className="stat-card">
          <div className="stat-num">{orders.length}</div>
          <div className="stat-label">الطلبات</div>
        </div>
        <div className="stat-card">
          <div className="stat-num">{orders.filter(o => o.status === 'pending').length}</div>
          <div className="stat-label">طلبات جديدة</div>
        </div>
        <div className="stat-card">
          <div className="stat-num">{totalRevenue.toFixed(0)} د.إ</div>
          <div className="stat-label">إجمالي المبيعات</div>
        </div>
      </div>

      {/* Tabs */}
      <div className="admin-tabs">
        <button className={tab === 'products' ? 'active' : ''} onClick={() => setTab('products')}>المنتجات</button>
        <button className={tab === 'orders' ? 'active' : ''} onClick={() => setTab('orders')}>الطلبات</button>
        <button className={tab === 'add' ? 'active' : ''} onClick={() => setTab('add')}>+ إضافة منتج</button>
      </div>

      {/* Products Tab */}
      {tab === 'products' && (
        <div className="admin-section">
          {products.map(p => (
            <div key={p.id} className="admin-product-row">
              <span className="row-emoji">{p.image_emoji}</span>
              <div className="row-info">
                <div className="row-name">{p.name}</div>
                <div className="row-price">{p.price} د.إ {p.badge && `· ${p.badge === 'best' ? 'الأكثر مبيعاً' : 'جديد'}`}</div>
              </div>
              <div className="row-actions">
                <button className={`stock-btn ${p.in_stock ? 'in' : 'out'}`} onClick={() => handleToggleStock(p.id, p.in_stock)}>
                  {p.in_stock ? 'متوفر' : 'نفد'}
                </button>
                <button className="del-btn" onClick={() => handleDelete(p.id)}>حذف</button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Orders Tab */}
      {tab === 'orders' && (
        <div className="admin-section">
          {orders.length === 0 ? (
            <p className="no-data">لا توجد طلبات بعد</p>
          ) : orders.map(o => (
            <div key={o.id} className="order-row">
              <div className="order-head">
                <div>
                  <div className="order-name">{o.customer_name}</div>
                  <div className="order-meta">{o.customer_phone} · {o.customer_address}</div>
                  <div className="order-date">{new Date(o.created_at).toLocaleDateString('ar-AE')}</div>
                </div>
                <div className="order-right">
                  <div className="order-total">{Number(o.total).toFixed(2)} د.إ</div>
                  <select
                    value={o.status}
                    onChange={e => handleOrderStatus(o.id, e.target.value)}
                    className={`status-select ${o.status}`}
                  >
                    <option value="pending">جديد</option>
                    <option value="confirmed">مؤكد</option>
                    <option value="shipped">في الطريق</option>
                    <option value="delivered">تم التوصيل</option>
                    <option value="cancelled">ملغي</option>
                  </select>
                </div>
              </div>
              {o.order_items?.length > 0 && (
                <div className="order-items">
                  {o.order_items.map(i => (
                    <span key={i.id} className="order-item-tag">{i.product_name} × {i.quantity}</span>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Add Product Tab */}
      {tab === 'add' && (
        <div className="admin-section">
          <form className="add-form" onSubmit={handleAdd}>
            <div className="form-row">
              <div className="form-group">
                <label>اسم المنتج *</label>
                <input type="text" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="مثال: كريم الأركان" />
              </div>
              <div className="form-group">
                <label>السعر (د.إ) *</label>
                <input type="number" value={form.price} onChange={e => setForm({ ...form, price: e.target.value })} placeholder="مثال: 89" />
              </div>
            </div>
            <div className="form-group">
              <label>الوصف</label>
              <textarea value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} placeholder="وصف المنتج..." rows={2} />
            </div>
            <div className="form-row">
              <div className="form-group">
                <label>الأيقونة</label>
                <select value={form.image_emoji} onChange={e => setForm({ ...form, image_emoji: e.target.value })}>
                  {EMOJIS.map(e => <option key={e} value={e}>{e}</option>)}
                </select>
              </div>
              <div className="form-group">
                <label>الشارة</label>
                <select value={form.badge} onChange={e => setForm({ ...form, badge: e.target.value })}>
                  <option value="">بدون شارة</option>
                  <option value="new">جديد</option>
                  <option value="best">الأكثر مبيعاً</option>
                </select>
              </div>
            </div>
            <button type="submit" className="add-product-btn" disabled={loading}>
              {loading ? 'جاري الإضافة...' : '+ إضافة المنتج'}
            </button>
          </form>
        </div>
      )}

      <div className={`toast ${toast ? 'show' : ''}`}>{toast}</div>
    </div>
  )
}
