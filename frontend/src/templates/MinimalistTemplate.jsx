function MinimalistTemplate({ profile, projects, skills }) {
    const name = profile.fullName || 'Your Name'

    return (
        <>
        
        <section className="portfolio-hero" id="about">
            {profile.image && (
                <img 
                src={profile.image}
                alt={name}
                className="portfolio-image"
                 />
            )}

<p className="portfolio-label">HELLO, I'M</p>

<h1>{name}</h1>

<h3>{profile.title || 'Develoepr'}</h3>

<p className="portfolio-bio">
    {profile.bio || 'Your professional introduction will appear here.'}
</p>

<div className="portfolio-links">
    {profile.githb && (
        <a href={profile.github} target="_blank" rel="noreferre">
            GitHub
        </a>
    )}

    {profile.linkedin && (
        <a href={profile.linkedin} target="_blank" rel="noreferre">
            LinkedIn
        </a>
    )}

    {profile.resume && (
        <a href={profile.resume} target="_blank" rel="noreferrer">
            Resume
        </a>
    )}
</div>

        </section>

        <section className="portfolio-section" id="skills">
            <h2>My Skills</h2>

            <div className="portfolio-skills">
                {skills.length > 0 ? (
                    skills.map((skill) => (
                        <div
                            className="portfolio-skill"
                            key={skill._id || skill.id || skill.name}
                            >
                                <h3>{skill.name}</h3>
                                <p>{skill.category}</p>
                                <span>{skill.level}</span>
                            </div>
                    ))
                ) : (
                    <p>No skills added yet.</p>
                )}
            </div>
        </section>

        <section className="portfolio-section" id="project">
            <h2>My Projects</h2>

            <div className="portfolio-projects">
                {projects.length > 0 ? (
                    projects.map((projects) => (
                        <div
                         className="portfolio-project"
                         key={projects._id || projects.id || projects.title}
                         >
                            {projects.screenshot && (
                                <img
                                   src={projects.screenshot}
                                   alt={projects.title}
                                   />
                            )}

                            <h3>{projects.title}</h3>
                            <p>{projects.description}</p>

                            <div className="portfolio-tech">
                                {(Array.isArray(projects.techStack)
                                   ? projects.techStack
                                   : (projects.techStack || '').split(',')
                            ).map((tech, index) => (
                                <span key={index}>{String(tech).trim()}</span>
                            ))}
                            </div>

                        <div className="portfolio-links">
                            {projects.github && (
                                <a href={projects.github} target="_blank" rel="noreferrer">
                                    GitHub
                                </a>
                            )}

                            {projects.live && (
                                <a href={projects.live} target="_blank" rel="noreferre">
                                    Live Demo
                                </a>
                            )}
                        </div>
                        </div>
                    ))
                ) : (
                    <p>No projects added yet.</p>
                )}
            </div>
        </section>
       </>
    )
}

export default MinimalistTemplate