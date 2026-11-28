import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import API from '../api'
import './Auth.css'

function Login(){
    const navigate = useNavigate()


    const [form, setForm] = useState({
        email: '',
        password: ''
    })

    const [message, setMessage] = useState('')
    const [isLoading, setIsLoading] = useState(false)

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        })
    }

    const handleSubmit = async (e) => {
         e.preventDefault()
         
         try{
            setIsLoading(true)
            setMessage('')

            const response = await API.post('/auth/login', form)

            console.log('Logged-in user:', response.data.user)

            localStorage.setItem('codefolioToken', response.data.token)
            localStorage.setItem('codefolioUser', JSON.stringify(response.data.user))

            setMessage('Login successfull')

            navigate('/')
         } catch (error) {
            setMessage(
                error.response?.data?.message || 'Unable to login. Please try again.'
            )
         } finally {
            setIsLoading(false)
         }
    }

    return(
        <div className="auth-page">
            <div className="auth-card">
                <h1>CodeFolio</h1>
                <p className="auth-subtitle">Welcome back! Login to your account.</p>

                <form onSubmit={handleSubmit}>
                    <label>Email Address</label>
                    <input 
                    type="email"
                    name="email"
                    placeholder="Entre your email"
                    value={form.email}
                    onChange={handleChange}
                    required
                    />

                    <label>Password</label>
                    <input 
                     type="password"
                    name="password"
                    placeholder="Entre your password"
                    value={form.password}
                    onChange={handleChange}
                    required
                    />

                    <button type="submit" disabled={isLoading}>
                        {isLoading ? 'Logginf in...' : 'Login'}
                    </button>

                    {message && (
                        <p className="auth-message">{message}</p>
                    )}
                </form>

                <p className="auth-switch">
                    Don't have ana ccount? <Link to="/register">Register</Link>
                </p>
            </div>
        </div>
    )
}

export default Login