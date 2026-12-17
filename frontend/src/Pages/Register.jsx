import React from 'react'
import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import '../Styles/FormStyle.css'
import { useAuth } from '../context/AuthContext'


const Register = () => {
    const { register } = useAuth()
    const [username, setUsername] = useState("")
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")

    const navigate = useNavigate()

    async function handleSubmit(event) {
        event.preventDefault();

        const requestBody = {
            username: username,
            email: email,
            password: password
        }

        try {
            await register(requestBody)
            navigate("/dashboard")
        }
        catch (e) {
            console.log("error submitting data = " + e);
            if (e.response.status == 409) {
                alert(e.response.data.message)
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
                <h2>Register Account</h2>
                <input type="text"
                    placeholder='Enter username'
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    required
                />
                <input type="email"
                    pattern='^[a-z0-9_]+@[a-z]+(\.[a-z]{2,})+$'
                    placeholder='Enter email (e.g. user@email.com)'
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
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

            <p>Already have an account?
                <Link to='/login'>Login instead</Link></p>
        </div>
    )
}

export default Register