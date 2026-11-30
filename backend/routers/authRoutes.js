const express = require('express')
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')
const router = express.Router()

const User = require('../models/User')
const Portfolio = require('../models/Portfolio')

router.post('/register', async (req, res) => {
    try{
        const { username, email, password } = req.body

        if(!username || !email || !password) {
            return res.status(400).json({
                message: 'Username, email and password are required'
            })
        }

        if(password.length < 8) {
            return res.status(400).json({
                message: 'Password must be at least 8 character'
            })
        }

        const existingUser = await User.findOne({
            $or: [
                { email: email.toLowerCase().trim() },
                { username: username.toLowerCase().trim() }
            ]
        })

        if (existingUser){
            return res.status(400).json({
                message: 'Username or email already exists'
            })
        }

        const hashedPassword = await bcrypt.hash(password, 10)

        const portfolio = await Portfolio.create({
            username: username.toLowerCase().trim()
        })

        const user = await User.create({
            username,
            email,
            password: hashedPassword,
            portfolio: portfolio._id 
        })

        const token = jwt.sign(
            { userId: user._id },
            process.env.JWT_SECRET,
            { expiresIn: '7d' }
        )

        res.status(201).json({
            message: 'Account created successfully',
            token,
            user: {
                id: user._id,
                username: user.username,
                email: user.email,
                isPro: user.isPro 
            }
        })
    } catch (error) {
        console.error('Registration error:', error)
        res.status(500).json({
            message: 'Unable to create account'
        })
    }
})

router.post('/login', async (req, res) => {
    try{
        const { email, password } = req.body 

        if(!email || !password) {
            return res.status(400).json({
                message: 'Email and password are required'
            })
        }

        const user = await User.findOne({
            email: email.toLowerCase().trim()
        })

        console.log('USER PORTFOLIO ID:', user?.portfolio)

        if(!user) {
            return res.status(401).json({
                message: 'Invalid email or password' 
            })
        }

        const isMatch = await bcrypt.compare(password, user.password)

        if(!isMatch) {
            return res.status(401).json({
                message: 'Invalid email or password'
            })
        }

        const token = jwt.sign(
            { userId: user._id },
            process.env.JWT_SECRET,
            { expiresIn: '7d' }
        )
        console.log('LOGIN USER:', user.username)

        res.status(200).json({
            message: 'Login successfully',
            token,
            user: {
                id: user._id,
                username: user.username,
                email: user.email,
                isPro: user.isPro
                
            }
        })
    } catch (error) {
        console.error('Login error:', error)
        res.status(500).json({
            message: 'Unable to login'
        })
    }
})

module.exports = router 