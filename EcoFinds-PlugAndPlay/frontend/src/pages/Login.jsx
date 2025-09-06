import { useState } from 'react'
import api from '../api'
import axios from 'axios'

export default function Login() {
  const [mode, setMode] = useState('login')
  const [form, setForm] = useState({ username: '', email: '', password: '' })
  const [msg, setMsg] = useState('')

  const handle = (k) => (e) => setForm({...form, [k]: e.target.value})

  const submit = async (e) => {
    e.preventDefault()
    try {
      if (mode === 'register') {
        await api.post('auth/register/', { username: form.username, email: form.email, password: form.password })
        setMsg('Registered! You can login now.')
        setMode('login')
      } else {
        const { data } = await axios.post('http://127.0.0.1:8000/api/auth/token/', { username: form.username, password: form.password })
        localStorage.setItem('token', data.access)
        window.location.href = '/'
      }
    } catch (err) {
      setMsg('Error: ' + (err.response?.data?.detail || 'Check inputs'))
    }
  }

  return (
    <div style={{padding:20}}>
      <h2>{mode === 'login' ? 'Login' : 'Register'}</h2>
      <form onSubmit={submit} style={{display:'grid', gap:8, maxWidth:300}}>
        <input placeholder="Username" value={form.username} onChange={handle('username')} required/>
        {mode === 'register' && <input placeholder="Email" value={form.email} onChange={handle('email')} />}
        <input placeholder="Password" type="password" value={form.password} onChange={handle('password')} required/>
        <button type="submit">{mode === 'login' ? 'Login' : 'Register'}</button>
      </form>
      <p>{msg}</p>
      <button onClick={() => setMode(mode === 'login' ? 'register' : 'login')}>
        Switch to {mode === 'login' ? 'Register' : 'Login'}
      </button>
    </div>
  )
}
