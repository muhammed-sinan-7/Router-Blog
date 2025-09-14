import React from 'react'
import { Route, Routes } from 'react-router-dom'
import About from '../Pages/About'
import Contact from '../Pages/Contact'
import MainLayout from '../Layout/MainLayout'
import Register from '../Pages/Register'
import Login from '../Pages/Login'

function AppRouter() {
    return (
        <div>

            <Routes>
                <Route path='/' exact element={<MainLayout />}>
                    <Route path='/about' element={<About />} />
                    <Route path='/contact' element={<Contact />} />
                    
                </Route>
                <Route path='/register' element={<Register/>}/>
                    <Route path='/login' element={<Login/>}/>

            </Routes>


        </div>
    )
}

export default AppRouter
