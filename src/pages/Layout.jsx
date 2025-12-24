import React, {useState} from 'react'
import NavBar from '../components/NavBar/NavBar'
import { Outlet } from 'react-router-dom'
import Footer from '../components/Footer/Footer'
import Popup from '../components/Popup/Popup'

const Layout = () => {
    const [orderPopup, setOrderPopup]=useState(false)
  const handleOrderPopup=()=>{
    setOrderPopup(!orderPopup)
  }
  return (
    <>
    <NavBar handleOrderPopup={handleOrderPopup}/>
    <Outlet />
    <Footer />
    <Popup orderPopup={orderPopup} setOrderPopup={setOrderPopup}/>
    </>

  )
}

export default Layout