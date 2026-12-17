import React from 'react'
import { useNavigate } from 'react-router-dom'
import '../Styles/PageNotFound.css'

const NotFound = () => {
    const navigate = useNavigate()
    const redirect = () => {
        navigate(-1, {replace:true})
    }
    return (
        <div className='pageNotFound'>
            <p>
                <h1>404.</h1>Page not found
            <br />Want to go back?
            </p>
            <button onClick={redirect}>Click here</button>
        </div>
    )
}

export default NotFound
