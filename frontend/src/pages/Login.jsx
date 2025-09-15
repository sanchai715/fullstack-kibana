import React, { useState } from 'react'
import api from '../api'

export default function Login(){
  const [email,setEmail] = useState('demo@demo.com')
  const [password,setPassword] = useState('password')
  const [msg,setMsg] = useState('')
  const submit = async (e) => {
    e.preventDefault()
    setMsg('')
    try{
      const { data } = await api.post('/login',{email,password})
      localStorage.setItem('token', data.token)
      setMsg('Login success! Go to Dashboard')
    }catch(e){
      setMsg('Invalid credentials')
    }
  }
  return (
    <form onSubmit={submit} style={{maxWidth:360}}>
      <h2>Login</h2>
      <label>Email</label>
      <input value={email} onChange={e=>setEmail(e.target.value)} style={{width:'100%',marginBottom:8}}/>
      <label>Password</label>
      <input type="password" value={password} onChange={e=>setPassword(e.target.value)} style={{width:'100%',marginBottom:8}}/>
      <button type="submit">Login</button>
      <div style={{marginTop:8}}>{msg}</div>
    </form>
  )
}
