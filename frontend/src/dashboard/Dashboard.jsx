import React from 'react'
import SideBar from "../components/SideBar";
import { Outlet } from "react-router-dom";
import '../Styles/Dashboard.css'

const Dashboard = () => {
    return (
        <div className='dashboard'>
            <SideBar />
            <div className='dashboard-content'>
                <Outlet />
            </div>
        </div>
    );
}

export default Dashboard;
