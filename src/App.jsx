import React from 'react'
import { Route, Routes } from 'react-router-dom'
import DashboardLayout from './layouts/DashboardLayout'
import Home from './page/Home'
import Product from './page/Product'
import Profile from './page/Profile'

const App = () => {
  return (
    <Routes>
      <Route path='/' element={ <DashboardLayout/> } >
        <Route path='/' element={ <Home/> } />
        <Route path='/product' element={ <Product/> } />
        <Route path='/profile' element={ <Profile/> } />
        <Route path='*' element={ <h1>404</h1> }/>
      </Route>
    </Routes>
  )
}

export default App