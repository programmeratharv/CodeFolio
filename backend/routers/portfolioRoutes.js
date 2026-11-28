const express = require('express')
const router = express.Router()
const Portfolio = require('../models/Portfolio')
const authMiddleware = require('../middleware/authMiddleware')
const User = require('../models/User')

router.post('/', authMiddleware, async (req,res) => {
    try{
        const user = await User.findById(req.user.userId)

        if(!user) {
            return res.status(404).json({
                message: 'User not found'
            })
        }

        if(user.portfolio) {
            return res.status(409).json({
                message: 'Portfolio already exists for this user'
            })
        }

        const portfolio = await Portfolio.create({
            username: user.username,
            profile: req.body.profile || {},
            projects: req.body.projects || [],
            skills: req.body.skills || [],
            templateId: req.body.templateId || 'Minimalist' 
        })

        user.portfolio = portfolio._id
        await user.save()

        res.status(201).json({
            message: 'POrtfolio created successfully',
            portfolio 
        })
    } catch (error) {
        console.error('CREATE PORTFOLIO ERROR:', error)

        res.status(400).json({
            message: error.message
        })
    }
})
        
router.get('/:username', async (req, res) => {
    try{
        const portfolio = await Portfolio.findOne({
            username: req.params.username 
        })

        if (!portfolio) {
            return res.status(404).json({
                message: 'Portfolio not found'
            })
        }

        res.json(portfolio)


    } catch (error) {
        res.status(500).json({
            message: error.message 
        })
    }
})

router.put('/:username', authMiddleware, async(req, res) => {
   
    try{
        const user = await User.findById(req.user.userId)

        if(!user) {
            return res.status(404).json({
                message: 'User not found'
            })
        }

        const existingPortfolio = await Portfolio.findOne({
            username: req.params.username 
        })

        if(!existingPortfolio){
            return res.status(404).json({
                message: 'Portfolio not found'
            })
        }

        if(!user.portfolio || user.portfolio.toString() !== existingPortfolio._id.toString()) {
            return res.status(403).json({
                message: 'You are not allowed to edit this portfolio'
            })
        }
        const allowedFields = ['profile', 'projects', 'skills', 'templateId']
        const updateData={}

        allowedFields.forEach((field) => {
            if(Object.prototype.hasOwnProperty.call(req.body, field)) {
                updateData[field] = req.body[field]
            }
        })

        if(Object.keys(updateData).length == 0) {
            return res.status(400).json({
                message: 'No valid fields proveided for updates'
            })
        }

        const portfolio = await Portfolio.findOneAndUpdate(
            { username: req.params.username },
            { $set: updateData },
            { returnDocument: 'after', runValidators: true} 
        )

        if (!portfolio) {
            return res.status(404).json({
                message: 'Portfolio not found'
            })
        }

        res.json({
            message: 'Portfolio update successfully!',
            portfolio 
        })
    } catch (error) {
        console.error('UPDATE PORTFOLIO ERROR:', error)
        res.status(400).json({
            message: error.message 
        })
    }
})


router.delete('/:username', authMiddleware, async(req, res) => {
    try{

        const user = await User.findById(req.user.userId)

        if(!user) {
            return res.status(404).json({
                message: 'User not found'
            })
        }

        const existingPortfolio = await Portfolio.findOne({
            username: req.params.username 
        })

        if(!existingPortfolio) {
            return res.status(404).json({
                message: 'Portfolio not found'
            })
        }

        if(!user.portfolio || user.portfolio.toString() !== existingPortfolio._id.toString()) {
            return res.status(403).json({
                message: 'You are not allowed to delete this portfolio'
            })
        }
        const portfolio = await Portfolio.findOneAndDelete({
            username: req.params.username
        })

        if(!portfolio) {
            return res.status(404).json({
                message: 'Portfolio not found'
            })
        }

        user.portfolio = null
        await user.save()
        
        res.json({
            message: 'Portfolio deleted successfully!'
        })


        } catch (error) {
            res.status(500).json({
                message: error.message 
            })
        }
})

module.exports = router

