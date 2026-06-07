import React, { useEffect, useState } from 'react'
import { supabase } from '../supabase'
import { useCart } from '../CartContext'
import './Home.css'

const BG_MAP = {
  '🧴': '#F9EDD5', '🌹': '#FCE8EC', '🫙': '#E8F5EC',
  '🌿': '#E5F0E5', '✨': '#F5F0D5', '🥥': '#FFF0DC', '🌺': '#FCE8F0'
}

export default function Home() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [toast, setToast] = useState('')
  const { addToCart } = useCart()

  useEffect(() => {
    fetchProducts()
  }, [])

  const fetchProducts = async () => {
    const { data, error } = await supabase
      .from('products')
      .select('*')
      .eq('in_stock', true)
      .order('created_at', { ascending: false })
    if (!error) setProducts(data)
    setLoading(false)
  }

  const handleAdd = (product) => {
    addToCart(product)
    setToast('✓ تمت الإضافة إلى السلة')
    setTimeout(() => setToast(''), 2500)
  }

  return (
    <div>
      {/* Hero */}
      <div className="hero">
        <p className="hero-tag">✦ أصالة مغربية · عناية فائقة ✦</p>
        <h1>أسرار <span>الجمال</span><br />من قلب المغرب</h1>
        <p>كريمات وزيوت طبيعية 100% مستخلصة من خيرات الطبيعة المغربية</p>
        <button className="btn-primary" onClick={() => document.getElementById('products').scrollIntoView({ behavior: 'smooth' })}>
          تسوقي الآن
        </button>
      </div>

      <div className="ornament">◈ ◇ ◈ ◇ ◈</div>

      {/* Products */}
      <div className="section-header" id="products">
        <p className="section-tag">✦ مجموعتنا الحصرية</p>
        <h2>كريمات وعناية المغرب</h2>
      </div>

      {loading ? (
        <div className="loading">جاري التحميل...</div>
      ) : (
        <div className="products-grid">
          {products.map((p, i) => (
            <div key={p.id} className="product-card" style={{ animationDelay: `${i * 0.07}s` }}>
              <div className="product-img" style={{ background: BG_MAP[p.image_emoji] || '#FAF6EE' }}>
                <div className="product-img-inner">{p.image_emoji}</div>
                {p.badge === 'new' && <span className="badge-new">جديد</span>}
                {p.badge === 'best' && <span className="badge-best">الأكثر مبيعاً</span>}
              </div>
              <div className="product-info">
                <div className="product-name">{p.name}</div>
                <div className="product-desc">{p.description}</div>
                <div className="product-footer">
                  <span className="product-price">{p.price} د.إ</span>
                  <button className="add-btn" onClick={() => handleAdd(p)}>+ أضف للسلة</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Toast */}
      <div className={`toast ${toast ? 'show' : ''}`}>{toast}</div>
    </div>
  )
}
