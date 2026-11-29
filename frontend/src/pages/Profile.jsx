import { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import './Profile.css'
import API from '../api'

function Profile({ onBack })
{

    const {
        register,
        handleSubmit: handleFormSubmit,
        reset,
        watch,
        formState: { errors }
    } = useForm()
    const profileImage = watch('image')


    const [profile, setProfile] = useState(() => {
        const saved = localStorage.getItem('codefolioProfile')

        if (saved) {
            const data = JSON.parse(saved)
              
            return {
            fullName: data.fullName || '',
            title: data.title ||'',
            bio: data.bio ||'',
            image: data.image || '',
            github: data.github || '',
            linkedin: data.linkedin || '',
            resume: data.resume ||'',
        }
        }
        return {
            fullName: '',
            title: '',
            bio: '',
            image: '',
            github: '',
            linkedin: '',
            resume: '',
        }
    })

    useEffect(() => {
        reset(profile)
    }, [profile, reset])


    const [message, setMessage] = useState('')
    const [isSaving, setIsSaving] = useState(false)

    const handleChange = (e) => 
    {
        const { name, value} = e.target
        
        setProfile({
            ...profile,
            [name]: value 
        })

        setMessage('')
    }

    const handleSubmit = async (formData) => 
    {
        

        try {
            setIsSaving(true)
            setMessage('')

            const token = localStorage.getItem('codefolioToken')
            const savedUser = JSON.parse(
                localStorage.getItem('codefolioUser') || '{}'
            )

            if(!token || !savedUser.username){
                setMessage('Please Login again.')
                return 
            }

            const response = await API.put(
                `/portfolios/${savedUser.username}`,
                { profile: formData },
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            )
        
             setProfile(formData)

        localStorage.setItem(
            'codefolioProfile',
            JSON.stringify(formData)
        )

        setMessage('PRofile saved to database successfully!')

        console.log(response.data)

    } catch (error) {
        console.error('Profile save error:', error)

        setMessage(
            error.response?.data?.message ||
            'Unable to save profile. Please try again.'
        )
    } finally {
        setIsSaving(false)
    }
}

    return (
        <div className="profile-page">

            <div className="profile-header">
                <div>
                    <h1>My Profile</h1>
                    <p>Manage your professional information.</p>
                </div>

                <button
                className="profile-back"
                onClick={onBack}
                >
                    ← Back
                </button>
            </div>

            <form onSubmit={handleFormSubmit(handleSubmit)} className="profile-form">

                <div className="profile-section">
                    <h2>Personal Information</h2>
                    <p>Tell the wolrd about yourself.</p>

                    <div className="profile-image-preview">
                        {profileImage ? (
                            <img
                            src={profileImage}
                            alt="profile preview"
                            />
                        ) : (
                            <span>👤</span>
                        )}
                    </div>

                    <label>Full Name *</label>
                    <input type= "text"
                    name= "fullName"
                    placeholder= "Enter your full name"
                    {...register('fullName', {
                        required: 'Full name is required'
                    })}
                    />

                    {errors.fullName && (
                        <p className="form-error">{errors.fullName.message}</p>
                    )}

                    <label>Professional Title *</label>
                    <input
                    type="text"
                    name="title"
                    placeholder="e.g Full Stack Developer"
                    {...register('title', {
                         required: 'Professional title is required'
                    })}
                    />

                    {errors.title && (
                        <p className="form-error">{errors.title.message}</p>
                    )}

                    <label>Profile Image URL</label>
                    <input 
                    type="url"
                    name="image"
                    placeholder="https://example.com/photo.jpg"
                      {...register('image')}
                    />

                    <label>About Me / Bio *</label>
                    <textarea
                    
                    placeholder= "Write something about yourself..."
                    rows="5"
                    {...register('bio', {

                          required: 'Bio is required'
                    })}
                    
                    />

                    {errors.bio &&(
                        <p className="form-error">{errors.bio.message}</p>
                    )}
                </div>


                <div className="profile-section">
                    <h2>Social Links</h2>
                    <p>Connect your professional accounts.</p>

                    <label>GitHub Profile</label>
                    <input
                    type="url"
                    
                    placeholder="https://github.com/username"
                    {...register('github')}
                    />
                    <label>LinkedIn Profile</label>
                    <input
                    type="url"
                    
                    placeholder="https://linkedin.com/in/username"
                    {...register('linkedin')}
                    />

                    <label>Resume URL</label>
                    <input
                    type="url"
                   
                    placeholder="https://example.com/resume.pdf"
                    {...register('resume')}
                    />
                </div>

                <div className="profile-save-area">
                    {
                        message && (
                            <p className="success-meaage">
                             ✓ {message}   
                            </p>
                        )
                    }

                    <button 
                    type="submit" 
                    className="save-profile-btn"
                    disabled={isSaving}
                    >
                        {isSaving ? 'Saving...' : 'Save Profile →'}
                    </button>
                </div>
            </form>
        </div>
    )
}

export default Profile 