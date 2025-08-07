import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Home from '../../Screens/Home/Home.jsx'
import About from '../../Screens/About/About.jsx'
import Career from '../../Screens/Career/Career.jsx'
import Contact from '../../Screens/Contact/Contact.jsx'
import Amenities from '../../Screens/Amenities/Amenities.jsx'
import Performance from '../../Screens/Performance/Performance.jsx'

const Routing = () => {
  return (
    <>
    <BrowserRouter>
    <Routes>
        <Route path='/' element={<Home/>} />
        <Route path='/about' element={<About/>} />
        <Route path='/career' element={<Career/>} />
        <Route path='/contact' element={<Contact/>} />
        <Route path='/amenities' element={<Amenities/>} />
        <Route path='/performance' element={<Performance/>} />
    </Routes>
    </BrowserRouter>
    </>
  )
}

export default Routing
