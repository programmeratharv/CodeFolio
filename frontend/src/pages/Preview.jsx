import { useEffect, useState } from 'react'
import './Preview.css'
import { useNavigate, useParams } from 'react-router-dom'
import API from '../api'
import { Helmet } from 'react-helmet-async'

import MinimalistTemplate from '../templates/MinimalistTemplate'
import CyberpunkTemplate from '../templates/CyberpunkTemplate'
import CorporateTemplate from '../templates/CorporateTemplate'

function Preview() {
    const navigate = useNavigate()
    const { username } = useParams()
    const portfolioUsername = username || 'atharv'
    const [profile, setProfile] = useState({})
    const [projects, setProjects] = useState([])
    const [skills, setSkills] = useState([])
    const [template, setTemplate] = useState('Minimalist')
    const [loading, setLoading] = useState(true)
    const [notFound, setNotFound] = useState(false)

    const [contactForm, setContactForm] = useState({
        name: '',
        email: '',
        subject: '',
        message: ''
    })

    const [contactMessage, setContactMessage] = useState('')
    const [isSending, setIsSending] = useState(false)

    const handleContactChange = (e) => {
        setContactForm({
            ...contactForm,
            [e.target.name]: e.target.value 
        })
    }

    const handleContactSubmit = async (e) => {
        e.preventDefault()

        try {
            setIsSending(true)
            setContactMessage('')

            const response = await API.post('/contact', contactForm)

            setContactMessage(response.data.message)

            setContactForm({
                name: '',
                email: '',
                subject: '',
                message: ''
            })
        } catch (error) {
            setContactMessage(
                error.response?.data?.message ||
                "Unable to send message. Please try again."
            )
        } finally {
            setIsSending(false)
        }
    }

   useEffect(() => {
    const loadPortfolio = async () => {
        try{
            const response = await API.get(`/portfolios/${portfolioUsername}`)

            const portfolio = response.data

            const databaseProfile = portfolio.profile || {}
            const databaseProjects= portfolio.projects || []
            const databaseSkills = portfolio.skills || []

            setProfile(databaseProfile)
            setProjects(databaseProjects)
            setSkills(databaseSkills)

            localStorage.setItem(
                'codefolioProfile',
                JSON.stringify(databaseProfile)
            )

            localStorage.setItem(
                'codefolioProjects',
                JSON.stringify(databaseProjects)
            )

            localStorage.setItem(
                'codefolioSkills',
                JSON.stringify(databaseSkills)
            )

            setTemplate(portfolio.templateId || 'Minimalist')
        } catch (error) {
            console.error('Portfolio loading error:', error)

            if (error.response?.status === 404) {
                setNotFound(true)
            }
        } finally {
            setLoading(false)
        }
    }

    loadPortfolio()
   }, [])

    const name = profile.fullName || 'Your Name'

    const templateComponents = {
        Minimalist: MinimalistTemplate,
        Cyberpunk: CyberpunkTemplate,
        Corporate: CorporateTemplate 
    }

    const SelectedTemplate = templateComponents[template] || MinimalistTemplate 

    if (loading) {
        return <h2>Loading portfolio...</h2>
    }

    if(notFound){
        return(
            <div className = "portfolio-not-found">
                <h1>404- portfolio Not Found</h1>
                <p>Sorry, this portfolio does not exist.</p>
                <button onClick={() => navigate('/')}>
                    Go To Dashboard
                </button>
            </div>
        )
    } 
    

    return (
        <div className={`portfolio-page ${template.toLowerCase()}`}>

            <Helmet>
                <title>{name} | Developer Portfolio</title>

                <meta 
                name = "description"
                content = {
                    profile.bio ||
                    `Explore ${name}'s developer portfolio, skills an dprojects.`
                }
                />

                <meta 
                name= "author"
                content= {name}
                />
            </Helmet>

            <nav className="portfolio-nav">

                <h2>{name}</h2>

                <div>
                    <a href="#about">About</a>
                    <a href="#skills">Skills</a>
                    <a href="#projects">Projects</a>
                    <a href="#Contact">Contact</a>

                    <button
                    className="edit-portfolio-btn"
                    onClick={() => navigate('/')}
                    >
                       ✏️ Edit Portfolio 
                    </button>
                </div>
            </nav>

           <SelectedTemplate
           profile={profile}
           projects={projects}
           skills={skills}
           />


            <section className="portfolio-section contact-section" id="contact">
                <h2>Get In Touch</h2>
                <p>Have a project in mind or just want to connect? Send me a message!</p>

                <form className="contact-form" onSubmit={handleContactSubmit}>

                    <input
                      type="text"
                      name="name"
                      placeholder="Your Name"
                      value={contactForm.name}
                      onChange={handleContactChange}
                      required
                      />

                      <input
                      type="email"
                      name="email"
                      placeholder="Your Email"
                      value={contactForm.email}
                      onChange={handleContactChange}
                      required
                      />

                      <input
                      type="text"
                      name="subject"
                      placeholder="Subject (Optional)"
                      value={contactForm.subject}
                      onChange={handleContactChange}
                      />

                      <textarea  
                         name="message"
                         placeholder="Write your message..."
                         value={contactForm.message}
                         onChange={handleContactChange}
                         required
                         rows="5"
                      />

                    <button type="submit" disabled={isSending}>
                        {isSending ? 'Sending...' : 'Send Message'}
                    </button>

                    {contactMessage && (
                        <p className="contact-message">{contactMessage}</p>
                    )}
                </form>
            </section>

            <footer className="portfolio-footer">
                Built with CodeFolio ❤️
            </footer>
        </div>
    )

}

export default Preview 