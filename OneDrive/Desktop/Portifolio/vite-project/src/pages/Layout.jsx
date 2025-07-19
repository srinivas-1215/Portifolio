import React from 'react'
import Header from '../components/Header'
import { Outlet } from 'react-router-dom'
import Myprofile from '../components/Myprofile'



const Layout = () => {
  return (
    <div className='bg-black'>
      <Header />
      <Myprofile />
      <Outlet />
    </div>
  )
}

export default Layout
