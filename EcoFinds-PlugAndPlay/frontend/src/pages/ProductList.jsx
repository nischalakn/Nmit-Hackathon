import { useEffect, useState } from 'react'
import api from '../api'

export default function ProductList() {
  const [products, setProducts] = useState([])
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('')

  const load = async () => {
    const params = {}
    if (search) params.search = search
    if (category) params.category = category
    const { data } = await api.get('products/', { params })
    setProducts(data)
  }

  useEffect(() => { load() }, [])

  const addToCart = async (product_id) => {
    await api.post('cart/', { product_id, quantity: 1 })
    alert('Added to cart')
  }

  return (
    <div style={{padding:20}}>
      <h2>Available Products</h2>
      <div style={{display:'flex', gap:8, margin:'12px 0'}}>
        <input placeholder="Search title..." value={search} onChange={e=>setSearch(e.target.value)} />
        <input placeholder="Category..." value={category} onChange={e=>setCategory(e.target.value)} />
        <button onClick={load}>Apply</button>
      </div>
      <div style={{display:'grid', gridTemplateColumns:'repeat(auto-fill, minmax(220px, 1fr))', gap:12}}>
        {products.map(p => (
          <div key={p.id} style={{border:'1px solid #eee', padding:12, borderRadius:8}}>
            <img src={p.image_url || 'https://via.placeholder.com/300x180?text=EcoFinds'} alt={p.title} style={{width:'100%', height:140, objectFit:'cover'}}/>
            <h3>{p.title}</h3>
            <p>₹ {p.price}</p>
            <p style={{fontSize:12, color:'#666'}}>{p.category}</p>
            <button onClick={()=>addToCart(p.id)}>Add to Cart</button>
          </div>
        ))}
      </div>
    </div>
  )
}
