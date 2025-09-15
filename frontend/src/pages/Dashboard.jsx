import React, { useEffect, useState } from 'react'
import api from '../api'

export default function Dashboard(){
  const [data,setData] = useState(null)
  const [err,setErr] = useState('')
  useEffect(()=>{
    api.get('/dashboard').then(res=>setData(res.data)).catch(()=>setErr('Please login'))
  },[])
  if(err) return <p>{err}</p>
  if(!data) return <p>Loading...</p>
  return (
    <div>
      <h2>Dashboard</h2>
      <p>{data.message}</p>
      <small>{data.user}</small>
    </div>
  )
}
