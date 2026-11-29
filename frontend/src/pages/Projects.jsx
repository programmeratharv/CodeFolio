import { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import './Projects.css'
import API from '../api'


function Projects({ onBack }) {

    const{
        register,
        handleSubmit: handleFormSubmit,
        reset,
        formState: { errors }
    } = useForm()

    const [projects, setProjects] = useState(() => {
        const saved = localStorage.getItem('codefolioProjects')
        return saved ? JSON.parse(saved) : []
    })

   

    const [message, setMessage] = useState('')
    const [isSaving, setIsSaving] = useState(false)
    const [editingProjectId, setEditingProjectId] = useState(null)

  const getAuthConfig = () => {
    const token = localStorage.getItem('codefolioToken')

      return {
        headers: {
            Authorization: `Bearer ${token}`
        }
    }
  }

  const getUsername = () => {
    const user = JSON.parse(
        localStorage.getItem('codefolioUser') || '{}'
    )

    return user.username 
  }

    useEffect(() => {
        const loadProjects = async() => {
            try{
                const username = getUsername()

                if(!username) {
                    setMessage('Please login again.')
                    return 
                }

                const response = await API.get(`/portfolios/${username}`)

                const databaseProjects = response.data.projects || []
                

                setProjects(databaseProjects)

                localStorage.setItem(
                    'codefolioProjects',
                    JSON.stringify(databaseProjects)
                )
            } catch (error) {
                console.error('Project loading error:', error)
                setMessage('Unable to laod projects from database.')
            }
        }

        loadProjects()
    }, [])


    const handleEdit = (project) => {
        setEditingProjectId(project._id || project.id)

        reset({
            title: project.title || '',
            description: project.description || '',
            techStack: Array.isArray(project.techStack)
                        ? project.techStack.join(', ')
                        : project.techStack || '',
                        github: project.github || '',
                        live: project.live || '',
                        screenshot: project.screenshot || ''
        })
        setMessage('')
    }

    const handleSubmit = async (formData) => {
        

        const newProject = {
            ...formData,
           
            techStack: formData.techStack
                .split(',')
                .map(item => item.trim())
                .filter(Boolean)
        }

        const updatedProjects = editingProjectId 
        ? projects.map(project => 
            String(project._id || project.id) == String(editingProjectId)
            ? { ...project, ...newProject }
            : project 
        ) 
        : [...projects, newProject]

        

        try {
            setIsSaving(true)
            setMessage('')

          const username = getUsername()

          if(!username) {
            setMessage('Please login again.')
            return 
          }

          const response = await API.put(
            `/portfolios/${username}`,
            { projects: updatedProjects },
            getAuthConfig()
          )
            const savedProjects = response.data.portfolio.projects
        

        setProjects(savedProjects)

        localStorage.setItem(
            'codefolioProjects',
            JSON.stringify(savedProjects)
        )

        reset({
            title: '',
            description: '',
            techStack: '',
            github: '',
            live: '',
            screenshot: ''
        })
        setEditingProjectId(null)

        setMessage('Project saved to MongoDB successfully!')
    } catch (error){
        console.error('Proejct save error:', error)
        setMessage(
            error.response?.data?.message ||
            'Unable to save project. Please try again.'
        )
    } finally {
        setIsSaving(false)
    }
}

    const deleteProject = async (id) => {
        const updatedProjects = projects.filter(
            project => String(project._id || project.id) !== String(id)
        )

        try {
           const username = getUsername()

           if(!username){
            setMessage('Please login again.')
            return 
           }

           const response = await API.put(
            `portfolios/${username}`,
            { projects: updatedProjects },
            getAuthConfig()
           )
        
            const savedProjects = response.data.portfolio.projects 

        setProjects(savedProjects)

        localStorage.setItem(
            'codefolioProjects',
            JSON.stringify(savedProjects)
        )
        setMessage('Project deleted sucecssfully')
    } catch (error) {
        console.error('Proejct delete error:', error)
        setMessage('Unable to delete project. Please try again')
    }
        }

    return (
        <div className="projects-page">

            <div className="projects-header">
                <div>
                    <h1>My Projects</h1>
                    <p>Showcase your development work.</p>
                </div>

                <button onClick={onBack} className="project-back">
                    ← Back
                </button>
            </div>

            <div className="project-form-card">
                <h2>Add New Project</h2>
                <p>Enter your project detail below</p>

                <form onSubmit={handleFormSubmit(handleSubmit)}>

                    <label>Project Title *</label>
                    <input
                        type="text"
                        placeholder="e.g. CodeFolio"
                        {...register('title', {
                              required: "Project title is required"
                        })}
                       
                    />

                    {errors.title && (
                        <p className="form-error">{errors.title.message}</p>
                    )}

                    <label>Project Description</label>
                    <textarea
                        placeholder="describe your projects..."
                        rows="4"
                        {...register('description', {
                               required: 'Project description is required'
                        })}
                        
                    />

                    {errors.description && (
                        <p className="form-error">{errors.description.message}</p>
                    )}

                    <label>Tech Stack</label>

                    <input
                    type="text"
                        placeholder="React, Node.js, MongoDB"
                        {...register('techStack', {
                                   required: 'Tech Stack is required'
                        })}
                        
                    />

                    {errors.techStack && (
                        <p className="form-error">{errors.techStack.message}</p>
                    )}

                    <label>GitHub Repository URL</label>
                    <input
                        type="URL"
                       
                        placeholder="https://github.com/username/project"
                        {...register('github')}
                    />

                    <label>Live Demo URL</label>
                    <input
                        type="url"
                     
                        placeholder="https://yourproject.com"
                        {...register('live')}
                    />

                    <label>Project Screenshot URL</label>
                    <input
                        type="url"
                       
                        placeholder="https://example.com/image.png"
                        {...register('screenshot')}
                    />

                    <button 
                    type="submit" 
                    className="add-project-btn"
                    disabled={isSaving}
                    >

                      {isSaving 
                      ? 'Saving...' 
                      : editingProjectId 
                      ? 'Save Changes'
                      : '+ Add Project'}

                    </button>
                    
                    {message && (
                        <p className="project-success">{message}</p>
                    )}

                    {editingProjectId &&(
                        <button 
                        type="button"
                        className="cancel-edit-btn"
                        onClick={() => {
                            setEditingProjectId(null)
                            reset({
                                title: '',
                                description: '',
                                techStack: '',
                                github: '',
                                live: '',
                                screenshot: ''
                            })
                            setMessage('')
                        }}
                        >
                            Cancel Editing 
                        </button>
                    )}

                </form>
            </div>

            <div className="projects-list">
                <h2>Your Projects ({projects.length})</h2>

                {projects.length === 0 ? (
                    <p className="empty-projects">
                        No projects added yet. Start by adding your Projects.
                    </p>
                ) : (

                    <div className="project-grid">

                        {projects.map(project => 
                            <div className="project-card"
                             key={project._id || project.id}
                             >

                                {project.screenshot &&(
                                    <img
                                    src={project.screenshot}
                                    alt={project.title}
                                    className="project-image"
                                    />
                                )}

                                <h3>{project.title}</h3>
                                <p>{project.description}</p>

                                <div className="tech-tags">
                                    {project.techStack.map((tech, index) => (
                                        <span key={index}>{tech}</span>
                                    ))}
                                </div>

                                <div className="project-links">
                                    {project.github && (
                                        <a
                                        href={project.github}
                                        target="_blank"
                                        rel="noreferrer"
                                        >
                                            GitHub  ↗
                                        </a>
                                    )}

                                    {project.live && (
                                        <a
                                        href={project.live}
                                        target="_blank"
                                        rel="noreferrer"
                                        >
                                            Live Demo ↗
                                        </a>
                                    )}
                                </div>

                               <button 
                                      className="edit-project-btn"
                                      onClick={() => handleEdit(project)}
                                      >
                                        Edit Project 
                                        </button> 
                               
                               <button 
                                className="delete-project-btn"
                                onClick={() => deleteProject(
                                    project._id || project.id
                                )}
                                >
                                   Delete Project
                                </button>


                            </div>
                        )}
                    </div>
                )}
            </div>
        </div>
    )
}

export default Projects