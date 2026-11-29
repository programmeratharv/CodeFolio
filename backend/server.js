require('dotenv').config()
console.log('EMAIL_USER loaded:', Boolean(process.env.EMAIL_USER))
console.log('EMAIL_PASS loaded:', Boolean(process.env.EMAIL_PASS))


const express = require('express')
const mongoose = require('mongoose')
const cors = require('cors')
const contactRoutes = require('./routers/contactRoutes')
const authRoutes = require('./routers/authRoutes')

const portfolioRoutes= require('./routers/portfolioRoutes')

const app = express()


app.use(cors())
app.use(express.json())
app.use('/api/contact', contactRoutes)
app.use('/api/auth', authRoutes)

app.use('/api/portfolios', portfolioRoutes)

app.get('/', (req, res) => {
    res.send('CodeFolio Backend is Running')
})

app.use((req, res) => {
    res.status(404).json({
        message: 'Route not found'
    })
})

console.log('MONGO_URI loaded:', Boolean(process.env.Mongo_URI))
console.log('MONGO_URI length:', process.env.MONGO_URI?.length || 0)

mongoose.connect(process.env.MONGO_URI)
.then(() => {
    console.log('MongoDB COnnected Successfully!')

    const PORT = process.env.PORT || 5000

app.listen(PORT, () => {
    console.log(`CodeFolio server running on port ${PORT}`)

})
})

.catch((error) => {
    console.error('MongoDB COnnection Failed:', error.message)
})
