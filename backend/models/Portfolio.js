const mongoose = require('mongoose')

const profileSchema = new mongoose.Schema({
    fullName: {
        type: String,
        default: ''
    },

    title: {
        type: String,
        default: ''
    },

    bio: {
        type: String,
        default: ''
    },

    image: {
        type: String,
        default: ''
    },

    github: {
        type: String,
        default: ''
    },

    linkedin: {
        type: String,
        default: ''
    },

    resume: {
        type: String,
        default: ''
    },
})

const projectSchema = new mongoose.Schema({
    title: {
        type: String,
        default: ''
    },

     description: {
        type: String,
        default: ''
    },
      techStack: {
        type: [String],
        default: []
    },
       github: {
        type: String,
        default: ''
    },
        live: {
        type: String,
        default: ''
    },
         screenshot:{
        type: String,
        default: ''
    },
})

const skillSchema = new mongoose.Schema({
    name: String,
    category: String,
    level: String
})

const portfolioSchema = new mongoose.Schema({
    username: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true
    },

    profile: {
        type: profileSchema,
        default: () => ({})
    },

    projects: [projectSchema],

    skills: [skillSchema],

    templateId: {
        type: String,
        enum: ['Minimalist', 'Cyberpunk', 'Corporate'],
        default: 'Minimalist'
    }
}, {timestamps: true})

const Portfolio = mongoose.model('Portfolio', portfolioSchema)

module.exports = Portfolio 