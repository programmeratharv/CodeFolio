const express = require('express')
const router = express.Router()
const transporter = require('../emailConfig')

router.post('/', async (req, res) => {
    console.log('CONTACT ROUTE HIT')
    try{
        const {name, email, subject, message } = req.body

        if (!name || !email|| !message){
            return res.status(400).json({
                message: 'Name, email, and message are required'
            })
        }

        const mailOptions = {
            from: process.env.EMAIL_USER,
            to: process.env.EMAIL_USER,
            replyTo: email,
            subject: subject || `New message from ${name}`,
            text:`
            Name: ${name}
            Email: ${email}

            Message:
            ${message}
            `
        }

        await transporter.sendMail(mailOptions)

        res.status(200).json({
            message: 'Message sent successfully'
        })
    } catch (error) {
        console.error('Email sending error:', error)

        res.status(500).json({
            message: 'Unable to send message. Please try again.'
        })
    }
})
module.exports = router