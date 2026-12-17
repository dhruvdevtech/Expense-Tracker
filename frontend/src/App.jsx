import React from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import axios from 'axios'
import './App.css'

import Login from './Pages/Login'
import Register from './Pages/Register'

import NotFound from './Pages/NotFound'
import Dashboard from './dashboard/Dashboard'
import Overview from './Pages/Overview'
import IncomePage from './Pages/IncomePage'
import ExpensePage from './Pages/ExpensePage'

import ProtectedRoute from './components/ProtectedRoute'


const App = () => {
    return (
        <>
            <Router>
                <Routes>
                    <Route path='/' element={<Navigate to="/dashboard" />} />

                    <Route path='/login' element={<Login />} />
                    
                    <Route path='/register' element={<Register />} />

                    <Route path='/dashboard' element={
                        <ProtectedRoute>
                            <Dashboard />
                        </ProtectedRoute>
                    } >

                        <Route index element={<Overview />} />
                        <Route path='income' element={<IncomePage />} />
                        <Route path='expense' element={<ExpensePage />} />

                    </Route>
                    
                    <Route path='/*' element={<NotFound />} />
                </Routes>
            </Router>
        </>
    )
}

export default App