import React from 'react'
import { Routes, Route, Link, useNavigate } from 'react-router-dom'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import UserInfo from './pages/UserInfo'

function Nav() {
  const navigate = useNavigate()
  const token = localStorage.getItem('token')
  const logout = () => { localStorage.removeItem('token'); navigate('/login') }
  return (
    <nav style={{display:'flex',gap:12,padding:12,borderBottom:'1px solid #ddd'}}>
      <Link to="/">Dashboard</Link>
      <Link to="/userinfo">User Info</Link>
      {token ? <button onClick={logout}>Logout</button> : <Link to="/login">Login</Link>}
    </nav>
  )
}

export default function App(){
  return (
    <div>
      <Nav />
      <div style={{padding:16}}>
        <Routes>
          <Route path="/" element={<Dashboard/>} />
          <Route path="/login" element={<Login/>} />
          <Route path="/userinfo" element={<UserInfo/>} />
        </Routes>
      </div>
    </div>
  )
}
