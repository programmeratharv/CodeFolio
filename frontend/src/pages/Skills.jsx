import { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import './Skills.css'
import API from '../api'

function Skills({ onBack })
{

    const {
        register,
        handleSubmit: handleFormSubmit,
        reset,
        formState: { errors }
    } = useForm()
  
    const [skills, setSkills] = useState(() => {
        const saved = localStorage.getItem('codefolioSkills')
        return saved ? JSON.parse(saved) : []
    })

   

    const [message, setMessage] = useState('')
    const [isSaving, setIsSaving] = useState(false)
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
        const loadskills = async () => {
            try{
                const username = getUsername()

                if(!username) {
                    setMessage('Please login again.')
                    return 
                }
                const response = await API.get(`/portfolios/${username}`) 

                const databaseSkills = response.data.skills || []

                setSkills(databaseSkills)

                localStorage.setItem(
                    'codefolioSkills',
                    JSON.stringify(databaseSkills)
                )
            } catch (error) {
                console.error('Sill loading error:', error)
                setMessage('Unable to load skills from database.')
            }
        }

        loadskills()
    }, [])

   

    const handleSubmit = async (formData) => {
        const updatedSkills = [...skills, formData]

        
      

        try{
            setIsSaving(true)
            setMessage('')

            const username = getUsername()

            if(!username) {
                setMessage('Please login again.')
                return 
            }

               const response = await API.put(
                `/portfolios/${username}`,
                { skills: updatedSkills },
                getAuthConfig()
               )

            const savedSkills = response.data.portfolio.skills 
        

        setSkills(savedSkills)

        localStorage.setItem(
            'codefolioSkills',
            JSON.stringify(savedSkills)
        )

        reset({
            name: '',
            category: 'Programming Language',
            level: 'Beginner'
        })

        setMessage('Skills saved to MongoDB successfully!')
    } catch (error){
        console.error('Skill save error:', error)

        setMessage(
            error.response?.data?.message ||
            'Unable to save skill. Please try again.'
        )
    } finally {
        setIsSaving(false)
    }
    }


    const deleteSKill = async (id) => {
        const updatedSkills = skills.filter(
            skill => String(skill._id || skill.id) !== String(id)
        )

        try{
            const username = getUsername()

            if(!username) {
                setMessage('Please login again.')
                return 
            }
           const response = await API.put(
            `/portfolios/${username}`,
            { skills: updatedSkills },
            getAuthConfig() 
           )

            const savedSkills = response.data.portfolio.skills 

            setSkills(savedSkills)

            localStorage.setItem(
                'codefolioSkills',
                JSON.stringify(savedSkills)
            )

            setMessage('Skill deleted successfully!')

        } catch (error) {
            console.error('Skill delete error:', error)
            setMessage('Unable to delete skill. Please try again.')
        }
    }



      

    return (
        <div className="skills-page">

            <div className="skills-header">
                <div>
                    <h1>My Skills</h1>
                    <p>Showcase your technical expertise</p>
                </div>

                <button onClick={onBack} className="skills-back">
                   ← Back  
                </button>
            </div>

            <div className="skills-form-card">
                <h2>Add New Skill</h2>
                <p>Add your technical skills below.</p>

                <form onSubmit={handleFormSubmit(handleSubmit)}>

                    <label>Skill Name *</label>
                    <input 
                       type="text"
                       placeholder="e.g. JavaScript"
                       {...register('name', {
                           required: 'Skill name is required'
                       })}
                       />

                       {errors.name && (
                        <p className="form-error">{errors.name.message}</p>
                       )}

                       <label>Skill Category</label>
                       <select 
                          {...register('category')}
                          >
                            <option>Programming Language</option>
                            <option>Frontend Development</option>
                            <option>Backend Developer</option>
                            <option>Database</option>
                            <option>Tools & Technologies</option>
                            <option>Other</option>
                          </select>

                          <label>Proficiency Level</label>
                          <select  
                             {...register('level')}
                             >
                                <option>Beginner</option>
                                 <option>Intermediate</option>
                                  <option>Advanced</option>
                                   <option>Expert</option>
                             </select>

                             <button type="submit" 
                             className="add-skill-btn"
                             disabled={isSaving}
                             >
                                {isSaving ? 'Saving...' : '+ Add Skill'}
                             </button>

                             {message && (
                                <p className="project-success">{message}</p>
                             )}
                </form>
            </div>

            <div className="skills-list">
                <h2>Your Skills ({skills.length})</h2>

                {skills.length === 0 ? (
                    <p className="empty-skills">
                        No skills added yet. Start adding your skills!
                    </p>
                ) : (


                    <div className="skills-grid">

                       {skills.map(skill => (
                        <div 
                        className="skill-card"
                         key={skill._id || skill.id}
                         >

                            <h3>{skill.name}</h3>

                            <p>{skill.category}</p>

                            <span className="skill-level">
                                {skill.level}
                            </span>

                            <button 
                            className="delete-skill-btn"
                            
                            onClick={() => deleteSKill(
                                skill._id || skill.id
                            )}
                            >
                                Delete 
                            </button>

                        </div>
                       ))} 
                    </div>
                )
            }
            </div>
        </div>
    )
}

export default Skills 