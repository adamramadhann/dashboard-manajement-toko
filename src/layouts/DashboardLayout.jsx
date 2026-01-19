import React from 'react'
import { Link, Outlet } from 'react-router-dom'
import Sidebar from '../components/Sidebar'
import HeaderBar from '../components/Header'

const DashboardLayout = () => {
  return (
    <div className='w-screen min-h-screen flex' >
        {/* siebar */}
        <Sidebar/>

        {/* content page */}
        <div className='flex-1 w-full h-full'>
            <HeaderBar/>
            <div className='p-5 w-full h-full'>
                <Outlet/>
            </div>
        </div>
    </div>
  )
}

export default DashboardLayout