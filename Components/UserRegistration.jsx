import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Validation from '../Tools/Validation'
const UserRegistration = () => {
    const [data,setData]=useState([])
    const [erro,setError]=useState({})
 
    
    const navigate=useNavigate()
    const handleSubmit=(e)=>{
        e.preventDefault()
        const neww={...data}
          setData(neww)
        // navigate('/Login')
        Validation(data,setError)
        console.log(neww);
           console.log(erro)
        
    }
  return (
  <>
    <form onSubmit={handleSubmit}>
        <label style={{color:"red"}} htmlFor='FirstName'>{erro.name}</label><br/>
        <input type="text" name="FirstName" placeholder='Enter FirstName' onChange={(e)=>setData({...data,[e.target.name]:e.target.value})} /><br/>
        <label htmlFor='LastName'/><br/>
        <input type="text" name="LastName" placeholder='Enter LastName' onChange={(e)=>setData({...data,[e.target.name]:e.target.value})} /><br/>
        <label htmlFor='email'/><br/>
        <input type="email" name="email" placeholder='Enter Email' onChange={(e)=>setData({...data,[e.target.name]:e.target.value})} /><br/>
        <label htmlFor='Password'/><br/>
        <input type="password" name="password" placeholder='Enter password' onChange={(e)=>setData({...data,[e.target.name]:e.target.value})} /><br/>
        <button type='submit'>Register</button>
    </form>
  </>
  )
}

export default UserRegistration