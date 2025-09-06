import { BrowserRouter, Routes, Route, Link, Navigate } from 'react-router-dom'
import Login from './pages/Login.jsx'
import ProductList from './pages/ProductList.jsx'
import AddProduct from './pages/AddProduct.jsx'
import Cart from './pages/Cart.jsx'
import Purchases from './pages/Purchases.jsx'

function Nav() {
  const token = localStorage.getItem('token')
  const logout = () => { localStorage.removeItem('token'); window.location.href = '/'; }
  return (
    <nav style={{display:'flex', gap:12, padding:12, borderBottom:'1px solid #ddd'}}>
      <Link to="/">EcoFinds</Link>
      <Link to="/add">Add</Link>
      <Link to="/cart">Cart</Link>
      <Link to="/purchases">Purchases</Link>
      { token ? <button onClick={logout}>Logout</button> : <Link to="/login">Login</Link> }
    </nav>
  )
}

const RequireAuth = ({children}) => {
  const token = localStorage.getItem('token')
  if (!token) return <Navigate to="/login" replace />
  return children
}

export default function App() {
  return (
    <BrowserRouter>
      <Nav />
      <Routes>
        <Route path="/" element={<ProductList />} />
        <Route path="/login" element={<Login />} />
        <Route path="/add" element={<RequireAuth><AddProduct /></RequireAuth>} />
        <Route path="/cart" element={<RequireAuth><Cart /></RequireAuth>} />
        <Route path="/purchases" element={<RequireAuth><Purchases /></RequireAuth>} />
      </Routes>
    </BrowserRouter>
  )
}
