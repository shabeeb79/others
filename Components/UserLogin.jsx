import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const UserLogin = () => {
    const [Ldata,setLdata]=useState([])
    const navigate=useNavigate()
    function handleLsub(e){
      e.preventDefault()
      const lnew={...Ldata}
      setLdata(lnew)
      console.log(lnew)
      navigate('/Home')
      
    }
  return (
    <>
    <form onSubmit={handleLsub}>
    <label htmlFor="Name"/><br/>
    <input type='text' name='Name' placeholder='Enter your Name' onChange={(e)=>setLdata({...Ldata,[e.target.name]:e.target.value})}/><br/>
     <label htmlFor="email"/><br/>
    <input type='email' name='email' placeholder='Enter your email' onChange={(e)=>setLdata({...Ldata,[e.target.name]:e.target.value})}/><br/>
     <label htmlFor="password"/><br/>
    <input type='password' name='password' placeholder='Enter your password' onChange={(e)=>setLdata({...Ldata,[e.target.name]:e.target.value})}/><br/>
     <button type='submit'>Login</button>
     </form>
    </>
  )
}

export default UserLogin