const mongoose = require('mongoose')

const userSchema = new mongoose.Schema({
    username: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true
    },

    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true
    },

    password: {
          type: String,
        required: true
    },

    portfolio: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Portfolio'
    },

    isPro: {
        type: Boolean,
        default: false 
    }
    
}, {
    timestamps: true
})

const User = mongoose.model('User', userSchema)

module.exports = User 