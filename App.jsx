import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import UserRegistration from './Components/UserRegistration'
import { Route, Routes } from 'react-router-dom'
import UserLogin from './Components/UserLogin'
import Home from './Components/Home'

function App() {
 

  return (


    <>
    <Routes>
      <Route path='/' element={<UserRegistration/>}/>
      <Route path='/Login' element={<UserLogin/>}/>
      <Route path='/Home' element={<Home/>}/>
    </Routes> 
    </>
  
  )
}

export default App
