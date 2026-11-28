const jwt = require('jsonwebtoken')

const authMiddleware = (req, res, next) => {
    try{
        const authHeader = req.headers.authorization
        if(typeof authHeader !== 'string') {
            return res.status(401).json({
                message: 'Invalid Authorization header'
            })
        }

        if(!authHeader.startsWith('Bearer ')) {
            return res.status(401).json({
                message: 'Authentication required. Please login.'
            })
        }

        const token = authHeader.split(' ')[1]

        const decoded = jwt.verify(token, process.env.JWT_SECRET)

        req.user = decoded 

        next()
    } catch (error) {
        console.log('JWT VERIFICATION ERROR:', error.message)
        return res.status(401).json({
            message: 'Invalid or expired token. Please login again.'
        })
    }
}

module.exports = authMiddleware