import { useEffect, useState } from 'react'
import api from '../api'

export default function Cart() {
  const [items, setItems] = useState([])

  const load = async () => {
    const { data } = await api.get('cart/')
    setItems(data)
  }

  useEffect(() => { load() }, [])

  const remove = async (id) => {
    await api.delete(`cart/${id}/`)
    load()
  }

  const checkout = async () => {
    await api.post('cart/checkout/')
    alert('Checked out!')
    load()
  }

  return (
    <div style={{padding:20}}>
      <h2>Your Cart</h2>
      <div style={{display:'grid', gap:8}}>
        {items.map(it => (
          <div key={it.id} style={{display:'flex', gap:12, alignItems:'center', border:'1px solid #eee', padding:8, borderRadius:8}}>
            <img src={it.product.image_url || 'https://via.placeholder.com/100'} alt={it.product.title} width="100" height="60"/>
            <div style={{flex:1}}>
              <div>{it.product.title}</div>
              <div>₹ {it.product.price} × {it.quantity}</div>
            </div>
            <button onClick={()=>remove(it.id)}>Remove</button>
          </div>
        ))}
      </div>
      {items.length > 0 && <button style={{marginTop:12}} onClick={checkout}>Checkout</button>}
    </div>
  )
}
