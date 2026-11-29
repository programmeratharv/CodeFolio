const express = require('express')
const router = express.Router()
const { Resend } = require('resend')

const resend = new Resend(process.env.RESEND_API_KEY)

router.post('/', async (req, res) => {
    console.log('CONTACT ROUTE HIT')

    try{
        const {name, email, subject, message} = req.body
        if(!name || !email || !message) {
            return res.status(400).json({
                message: 'Name, email, and message are required'
            })
        }

        const { data, error } = await resend.emails.send({
            from: 'CodeFolio <onboarding@resend.dev>',
            to: process.env.EMAIL_USER,
            replyTo: email,
            subject: subject || `New message from ${name}`,
            text: `
            Name: ${name}
            Email: ${email}

            Message: ${message}
            `
        })

        if(error) {
            console.error('RESEND ERROR:', error)
            return res.status(500).json({
                message: 'Unable to send message. PLease try again.'
            })
        }

        console.log('EMAIL SENT:', data?.id)

        res.status(200).json({
            message: 'Message sent successfully'
        })
    } catch (error) {
        console.error('Email senidng error:', error)

        res.status(500).json({
            message: 'Unable to send messgae. Please try again.'
        })
    }
})

module.exports = router