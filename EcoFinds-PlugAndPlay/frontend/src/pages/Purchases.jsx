import { useEffect, useState } from 'react'
import api from '../api'

export default function Purchases() {
  const [data, setData] = useState([])

  const load = async () => {
    const { data } = await api.get('purchases/')
    setData(data)
  }

  useEffect(() => { load() }, [])

  return (
    <div style={{padding:20}}>
      <h2>Previous Purchases</h2>
      <ul>
        {data.map(p => (
          <li key={p.id}>
            {p.product.title} — ₹ {p.price_at_purchase} — {new Date(p.purchase_date).toLocaleString()}
          </li>
        ))}
      </ul>
    </div>
  )
}
