import { Link, useNavigation } from 'react-router-dom'
import { useState } from 'react'

import API from '../api'
import './Auth.css'

function Register() {
    const navigate = () => window.location.href = '/'

    const [form, setForm] = useState({
        username: '',
        email: '',
        password: ''
    })

    const [message, setMessage] = useState('')
    const [isLoading, setIsLoading] = useState(false)

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name] : e.target.value
        })
    }

    const handleSubmit = async (e) => {
        e.preventDefault()

        try{
            setIsLoading(true)
            setMessage('')

            const response = await API.post('/auth/register', form)

            localStorage.setItem('codefolioToken', response.data.token)
            localStorage.setItem('codefolioUser', JSON.stringify(response.data.user))


            navigate('/')
        } catch (error) {
            setMessage(
                error.response?.data?.message ||
                'Unable to create account. Please try again.'
            )
        
    } finally { 
        setIsLoading(false)
    }
}

return(
    <div className="auth-page">
        <div className="auth-card">
            <h1>CodeFolio</h1>

            <p className="auth-subtitle">
                Create your developer account and build your portfolio.
            </p>

            <form onSubmit={handleSubmit}>
                <label>Username</label>
                <input 
                type="text"
                name="username"
                placeholder="Choose a username"
                value={form.username}
                onChange={handleChange}
                required 
                />

                <label>Email Address</label>
                <input
                type="email"
                name="email"
                placeholder="Enter your email"
                value={form.email}
                onChange={handleChange}
                required 
                />

                <label>Password</label>
                <input
                type="password"
                name="password"
                placeholder="Create a password (minimum 8 characters)"
                value={form.password}
                onChange={handleChange}
                minLength={8}
                required 
                />


                <button type="submit" disabled={isLoading}>
                    {isLoading ? 'Creatign Account...' : 'Create Account'}
                </button>

                {message && (
                    <p className="auth-message">{message}</p>
                )}
            </form>
            <p className="auth-switch">
                Already have a acount ? <Link to="/login">Login</Link>
            </p>
        </div>
    </div>
)
}

export default Register 