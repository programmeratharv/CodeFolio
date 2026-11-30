import { useEffect, useState } from 'react'
import './Dashboard.css'
import Profile from './Profile'
import Projects from './Projects'
import Skills from './Skills'
import Templates from './Templates'
import { useNavigate } from 'react-router-dom'
import API from '../api'

function Dashboard() {
    const navigate = useNavigate()

   let currentUser = {}

   try{
    const savedUser = localStorage.getItem('codefolioUser')
    currentUser = savedUser ? JSON.parse(savedUser) : {}

   } catch (error) {
    currentUser = {}
   }

    const displayName = currentUser.username || 'Developer'
    const [activeTab, setActiveTab] = useState('Overview')
    const savedProjects = JSON.parse(
        localStorage.getItem('codefolioProjects') || '[]'
    )

    const savedSkills = JSON.parse(
        localStorage.getItem('codefolioSkills') || '[]'
    )

    const [projectCount, setProjectCount] = useState(0)
    const [skillCount, setSkillCount] = useState(0)

    const [customDomain, setCustomDomain] = useState(
        localStorage.getItem('codefolioCustomDomain') || '' 
    )

    const [domainStatus, setDomainStatus] = useState(
        localStorage.getItem('codefolioDomainStatus') || 'Not Connected'
    )
     
    const handleDomainSave = () => {
        if(!customDomain.trim()) {
            setDomainStatus('Not Connected')
            localStorage.removeItem('codefolioCustomDomain')
            localStorage.removeItem('codefolioDomainStatus')
            return 
        }

        const formattedDomain = customDomain 
        .trim()
        .toLowerCase()

        setCustomDomain(formattedDomain)
        setDomainStatus('Pending Verification')

        localStorage.setItem(
            'codefolioCustomDomain',
            formattedDomain
        )

        localStorage.setItem(
            'codefolioDomainStatus',
            'Pending Verification' 
        )
    }
    useEffect(() => {
        const loadDashboardData = async () => {
            try{
                const user = JSON.parse(
                    localStorage.getItem('codefolioUser') || '{}'
                )

                if(!user.username) return

                const response = await API.get(
                    `/portfolios/${user.username}`
                )

                const portfolio = response.data 

                setProjectCount(portfolio.projects?.length || 0)
                setSkillCount(portfolio.skills?.length || 0)

                localStorage.setItem(
                    'codefolioProjects',
                    JSON.stringify(portfolio.projects || [])
                )
                localStorage.setItem(
                    'codefolioSkills',
                    JSON.stringify(portfolio.skills || [])
                )
            } catch (error) {
                console.error('Dashboard data laoding error:', error)
            }
        }

        loadDashboardData()
    }, [])

    if (activeTab === 'My Skills')
    {
        return (
            <Skills
            onBack={() => setActiveTab('Overview')}
            />
        )
    }
    if(activeTab === 'My Profile')
    {
        return (
            <Profile
            onBack={() => setActiveTab('Overview')}
            />
        )
    }
     
    if (activeTab === 'My Projects') {
        return (
            <Projects
            onBack={() => setActiveTab('Overview')}
            />
        )
    }

    if (activeTab === 'Templates')
    {
        return (
            <Templates
            onBack={() => setActiveTab('Overview')}
            />
        )
    }

    if (activeTab == 'Settings') {
        return (
            <div className="dashboard-main">
                <header classname="dashboard-hearder">
                    <div>
                        <h2>Settings</h2>
                        <p>Manage your Portfolio settings</p>
                    </div>

                    <button 
                    onClick={() => setActiveTab('Overview')}
                    className="project-back"
                    >
                        ← Back 
                    </button>
                </header>

                <section className="content-card">
                    <h3>Custom Domain</h3>
                    <p>Connect your own domain to your portfolio.</p>

                    <input 
                    type="text"
                    placeholder="www.example.com"
                    value={customDomain}
                    onChange={(e) => setCustomDomain(e.target.value)}
                    />

                    <button onClick={handleDomainSave}>
                        Save Domain 
                    </button>
                    
                    <p>Domain Status: {domainStatus}</p>
                </section>
            </div>
        )
    }

    const menuItems = [
        'Overview',
        'My Profile',
        'My Projects',
        'My Skills',
        'Templates',
        'Settings'
    ]

    return (
        <div className="dashboard">

            <aside className="sidebar">
                <div className="dashboard-logo">
                    <span className="logo-icon">C</span>
                    CodeFolio
                </div>

                <p className="menu-label">WORKSPACE</p>

                <div className="menu-items">
                    {
                        menuItems.map((item) => (
                            <button
                                key={item}
                                className={activeTab === item ? 'menu-item active' : 'menu-item'}
                                onClick={() => setActiveTab(item)}
                            >
                                {item === 'Overview' && '▦'}
                                {item === 'My Profile' && '♙'}
                                {item === 'My Projects' && '▣'}
                                {item === 'My Skills' && '✧'}
                                {item === 'Templates' && '▤'}
                                {item === 'Settings' && '⚙'}

                                <span>{item}</span>
                            </button>
                        )
                        )
                    }
                </div>

                <div className="sidebar-bottom">
                    <div className="user-avatar">
                        {displayName.charAt(0).toUpperCase()}
                    </div>

                    <div>
                        <h4>{displayName.toUpperCase()}</h4>
                        {currentUser.isPro ? (
                            <p className="pro-badge">✦ Pro Member</p>
                        ) : (
                            <p>Free Account</p>
                        )}
                    </div>
                </div>

                <button
                   className="logout-button"
                   onClick={() => {
                    localStorage.removeItem('codefolioToken')
                    localStorage.removeItem('codefolioUser')
                    navigate('/login')
                    
                   }}
                   >
                    🚪 Logout 
                   </button>
            </aside>

            <main className="dashboard-main">

                <header className="dashboard-header">
                    <div>
                        <h2>Dashboard</h2>
                        <p>Manage your developer identity</p>
                    </div>

                    <button 
                    className="view-portfolio"
                    onClick={() => navigate(`/${displayName}`)}
                    >
                        View Portfolio
                    </button>
                </header>

                <section className="welcome-section">
                    <div>
                        <span>WELCOME BACK</span>
                        <h1>Hey, {displayName}</h1>
                        <p>
                            Excited to build something crazy today?
                            Start your developer journey with us.
                        </p>
                    </div>
                    <div className="welcome-icon">🚀</div>
                </section>

                <section className="stats-grid">
                    <div className="stat-card">
                        <span>📁</span>
                        <p>Total Project</p>
                        <h2>{projectCount}</h2>
                    </div>

                    <div className="stat-card">
                        <span>⚡</span>
                        <p>Skills Added</p>
                        <h2>{skillCount}</h2>
                    </div>

                    <div className="stat-card">
                        <span>👁</span>
                        <p>Portfolio Views</p>
                        <h2>0</h2>
                    </div>
                </section>

                <section className="dashboard-content">
                    <div className="content-card">
                        <div className="content-heading">
                            <div>
                                <h3>Quick Actions</h3>
                                <p>Build your professional identity</p>
                            </div>
                        </div>

                        <div className="action-grid">
                            <button onClick={() => setActiveTab('My Profile')}>
                                <span>👤</span>
                                <h4>Edit Profile</h4>
                                <p>Update your personal information</p>
                            </button>

                            <button onClick={() => setActiveTab('My Projects')}>
                                <span>💻</span>
                                <h4>Add Project</h4>
                                <p>Showcase your latest work.</p>
                            </button>

                            <button onClick={() => setActiveTab('My Skills')}>
                                <span>✨</span>
                                <h4>Add Skills</h4>
                                <p>Highlight your technologies</p>
                            </button>

                            <button onClick={() => setActiveTab('Templates')}>
                                <span>🎨</span>
                                <h4>Select Template</h4>
                                <p>Customize your portfolio design</p>
                            </button>
                        </div>
                    </div>

                    <div className="content-card protfolio-status">
                        <h3>Portfolio Status</h3>
                        <div className="status-icon">🌐</div>
                        <h4>Your Portfolio is not published yet</h4>
                        <p>Complete your profile to get started</p>
                        <button onClick={() => setActiveTab('My Profile')}>
                            Complete Profile
                        </button>
                    </div>
                </section>

            </main>
        </div>

    )
}

export default Dashboard