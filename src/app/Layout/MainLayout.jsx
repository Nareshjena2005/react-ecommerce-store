import React from 'react'
import { Outlet } from 'react-router-dom'
import Navbar from '../../shared/ui/components/Navbar'

const MainLayout = () => {
  return (
    <div>
      <nav className='p-2'>
        <div className='overflow-hidden rounded-2xl'>
          <Navbar />
        </div>
      </nav>
      <div>
        <Outlet />
      </div>
    </div>
  )
}

export default MainLayout
