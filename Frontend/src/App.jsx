import React from 'react'
import Home from './Components/Home'
import { Route, Routes } from "react-router-dom"
import Courses from './Courses/Courses'
import Signup from './Components/Signup'
import Contact from './Components/Contact'



const App = () => {
  return (
    <div>
    <Routes>
      <Route path='/' element={<Home/>} />
      <Route path='/course' element={<Courses/>}/>
       <Route path='/signup' element={<Signup/>}/>
      <Route path='/contact' element={<Contact/>}/>
       
    </Routes>
    </div>
  )
}

export default App

