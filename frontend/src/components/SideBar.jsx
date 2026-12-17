import React, { useEffect, useState } from 'react'
import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import '../Styles/SideBar.css'
import default_user_profile from '../Assets/images/default_user_profile.svg'
import finance_icon from '../Assets/images/finance_icon.svg'

const SideBar = () => {

    const { user, logout } = useAuth()
    const navigate = useNavigate()

    // Theme state
    const [darkMode, setDarkMode] = useState(() => {
        const savedTheme = localStorage.getItem("expense-theme");

        if (savedTheme) {
            return savedTheme === "dark";
        }

        return false;
    })

    // sidebar state for responsveness
    const [sidebarOpen, setSidebarOpen] = useState(false)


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


    const handleLogout = async () => {
        await logout()
        navigate("/", { replace: true })
    }


    return (
        <>

            {/* Mobile menu button */}

            <button
                className="mobile-sidebar-toggle"
                onClick={() => setSidebarOpen(!sidebarOpen)}
            >
                {sidebarOpen ? "✕" : "☰"}
            </button>


            {/* Sidebar */}

            <aside className={sidebarOpen ? "sidebar-open" : ""}>

                <div className="sidebar-top">

                    {/* Logo */}
                    <div className='logo-section'>
                        <img src={finance_icon} alt="" />
                        <span>
                            Expense Tracker
                        </span>
                    </div>

                    {/* Theme button */}

                    <button
                        className="theme-toggle"
                        onClick={() => setDarkMode(!darkMode)}>

                        <span className="theme-icon">{darkMode ? "☀" : "☾"}</span>
                        <span>{darkMode ? "Light Mode" : "Dark Mode"}</span>
                        <span className="theme-switch">
                            <span className="theme-switch-dot"></span>
                        </span>

                    </button>
                    <hr />

                    {/* Navigation */}

                    <div className="navLinks">
                        <NavLink
                            to="/dashboard"
                            end
                            className={({ isActive }) =>
                                isActive ? "active-link" : ""
                            }
                            onClick={() => setSidebarOpen(false)}>
                            Overview
                        </NavLink>


                        <NavLink
                            to="/dashboard/income"
                            className={({ isActive }) =>
                                isActive ? "active-link" : ""
                            }
                            onClick={() => setSidebarOpen(false)}>
                            Income
                        </NavLink>


                        <NavLink
                            to="/dashboard/expense"
                            className={({ isActive }) =>
                                isActive ? "active-link" : ""
                            }
                            onClick={() => setSidebarOpen(false)}>
                            Expense
                        </NavLink>

                    </div>

                </div>

                {/* User information */}

                <div className="userDetails">
                    <img src={default_user_profile} alt="profile_pic" />
                    <div>
                        <h4>Username : {user.username}</h4>
                        <p>Email : {user.email}</p>
                        <p>Acc created at :{" "}{new Date(user.createdAt).toLocaleString()}</p>
                    </div>

                    {/* Logout */}

                    <div className='buttonDiv'>
                        <button onClick={handleLogout}>Logout</button>
                    </div>
                </div>
            </aside>
        </>
    )
}

export default SideBar;