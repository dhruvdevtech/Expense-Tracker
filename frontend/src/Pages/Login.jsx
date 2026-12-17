import React, { useEffect } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { useState } from 'react'
import '../Styles/FormStyle.css'
import { useAuth } from '../context/AuthContext'

const Login = () => {
    const { user, login } = useAuth()

    if (user != null) {
        return <Navigate to="/" replace />
    }

    const [identifier, setIdentifier] = useState("")
    const [password, setPassword] = useState("")

    const navigate = useNavigate()

    async function handleSubmit(event) {
        event.preventDefault();

        const requestBody = {
            username: identifier,
            email: identifier,
            password: password
        }

        try {
            await login(requestBody)
            navigate("/dashboard", {replace: true})
        }
        catch (e) {
            if (e.response == undefined) {
                console.error("Backend is not connected properly");
            }
            else {
                console.log("error submitting data = "+ e.response.data.message);
                if (e.status == 401) {
                    alert("Invalid credentials")
                }
            }
        }
    }
    // Theme state
        const [darkMode, setDarkMode] = useState(() => {
            const savedTheme = localStorage.getItem("expense-theme");
    
            if (savedTheme) {
                return savedTheme === "dark";
            }
    
            return false;
        })
    // Changing website theme
    useEffect(() => {

        if (darkMode) {
            document.documentElement.setAttribute("data-theme", "dark")
            localStorage.setItem("expense-theme", "dark")
        } else {
            document.documentElement.setAttribute("data-theme", "light")
            localStorage.setItem("expense-theme", "light")
        }

    }, [darkMode])

    return (
        <div className='form-container'>
            <form onSubmit={handleSubmit}>
                <h2>Login</h2>
                <input type="text"
                    placeholder='Enter username or email'
                    value={identifier}
                    onChange={(e) => setIdentifier(e.target.value)}
                    required
                />
                <input type="password"
                    placeholder='Enter password'
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                />

                <button type="submit">Submit</button>
            </form>
            <p>Don't have an account?
            <Link to='/register'>Register now</Link></p>
        </div>
    )
}

export default Login