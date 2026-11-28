import { useState } from 'react'
import './Templates.css'
import API from '../api'

function Templates({ onBack})
{

    const [selectedTemplate, setSelectedTemplate] = useState(
        localStorage.getItem('codefolioTemplate') || 'Minimalist'
    )
const getUsername = () => {
    const user = JSON.parse(
        localStorage.getItem('codefolioUser') || '{}'
    )

    return user.username 
}

const getAuthConfig = () => {
    const token = localStorage.getItem('codefolioToken')

    return {
        headers: {
            Authorization: `Bearer ${token}`
        }
    }
}
    const templates = [
    {
        id: 'Minimalist',
        name: 'Minimalist',
        description: 'Clean, simple and professional portfolio design.',
        tag: 'Professional',
        icon:'⚪'
    },

    {
        id: 'Cyberpunk',
        name: 'Cyberpunk',
        description: 'Bold neaon colours with a futuristic developer vibe.',
        tag: 'Creative',
        icon:'🌌'
    },

    {
        id: 'Corporate',
        name: 'Corporate',
        description: 'Elegent and modern for professional profiles.',
        tag: 'BUsiness',
        icon:'💼'
    }
    ]

    const handleSelect = async (templateId) => {
        const username = getUsername()

        if (!username) {
            alert('Please login again.')
            return 
        }

        try {
           await API.put (
            `/portfolios/${username}`,
            { templateId: templateId },
            getAuthConfig()
           )

            setSelectedTemplate(templateId)

            localStorage.setItem('codefolioTemplate', templateId)
            console.log('Template saved to MongoDB seccessfully!')

        } catch (error)  {
            console.error('Temaplate save error:', error)
            alert(
                error.response?.data?.message ||
                'Unable to save template. Please try again.'
            )
        }
    }

    return (
        <div className="templates-page">

            <header className="templates-hearder">

                <div>
                    <h1>Choose Your Template</h1>
                    <p>Selec a design taht represents your developer identity.</p>

                </div>

                <button className="template-back" onClick={onBack}>
                    ← Back 
                </button>
            </header>

            <section className="templates-grid">

                {templates.map((template) => (

                    <div 
                    className={`template-card ${selectedTemplate === template.id ? 'selected' : ''}`}
                    key={template.id}
                    >

                        <div className={`template-preview ${template.id.toLowerCase()}`}>
                            <span>{template.icon}</span>
                            <h2>{template.name}</h2>
                            <p>Developer Portfolio</p>
                            <div className="preview-lines">
                                <div></div>
                                <div></div>
                                <div></div>
                            </div>
                        </div>

                        <div className="template-details">
                            <div className="template-title">
                                <h3>{template.name}</h3>
                                <span>{template.tag}</span>
                            </div>

                            <p>{template.description}</p>

                            <button
                            className={selectedTemplate === template.id ? 'selected-button' : 'select-button'}
                                onClick={() => handleSelect(template.id)}
                                >
                                    {selectedTemplate === template.id
                                    ? '✓ selected'
                                    : 'select Template'}
                                </button>
                            
                        </div>
                    </div>
                ))}
            </section>

            <div className="template-note">
                <span>💡</span>
                Your selected template is saved automatically.
            </div>
        </div>
    )
}

export default Templates 