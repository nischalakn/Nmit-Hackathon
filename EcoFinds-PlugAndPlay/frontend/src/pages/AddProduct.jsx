import { useState } from 'react'
import api from '../api'

export default function AddProduct() {
  const [form, setForm] = useState({ title:'', description:'', category:'', price:'', image_url:'' })

  const submit = async (e) => {
    e.preventDefault()
    await api.post('products/', { ...form, price: Number(form.price) })
    alert('Product created')
    setForm({ title:'', description:'', category:'', price:'', image_url:'' })
  }

  const handle = (k) => (e) => setForm({ ...form, [k]: e.target.value })

  return (
    <div style={{padding:20}}>
      <h2>Add New Product</h2>
      <form onSubmit={submit} style={{display:'grid', gap:8, maxWidth:400}}>
        <input placeholder="Title" value={form.title} onChange={handle('title')} required />
        <input placeholder="Category" value={form.category} onChange={handle('category')} required />
        <input placeholder="Price" type="number" value={form.price} onChange={handle('price')} required />
        <input placeholder="Image URL (optional)" value={form.image_url} onChange={handle('image_url')} />
        <textarea placeholder="Description" value={form.description} onChange={handle('description')} rows={4} />
        <button type="submit">Submit Listing</button>
      </form>
    </div>
  )
}
