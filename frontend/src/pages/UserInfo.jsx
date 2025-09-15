import React, { useEffect, useState } from 'react'
import api from '../api'

export default function UserInfo(){
  const [data,setData] = useState(null)
  const [err,setErr] = useState('')
  useEffect(()=>{
    api.get('/userinfo').then(res=>setData(res.data)).catch(()=>setErr('Please login'))
  },[])
  if(err) return <p>{err}</p>
  if(!data) return <p>Loading...</p>
  return (
    <div>
      <h2>User Info</h2>
      <pre>{JSON.stringify(data,null,2)}</pre>
    </div>
  )
}
