import React from 'react'
import {BrowserRouter, Route, Routes, Link} from 'react-router-dom'
import Register from './Register'
import Login from './Login'
// import Users from './Users'
import Home from './Home'

const Main = () => {
  return (
    <div>
       <BrowserRouter>
      <Link to='/'>Register</Link> 
      <Link to='/log'>Login</Link>
      {/* <Link to='/users'>Users</Link> */}
       <Routes>
            <Route path='/' element={<Register/>}/>
            <Route path='/log' element={<Login/>}/>
            {/* <Route path='/users' element={<Users/>}/> */}
            <Route path='/home' element={<Home/>}/>
       </Routes>
       </BrowserRouter>
    </div>
  )
}
 
export default Main