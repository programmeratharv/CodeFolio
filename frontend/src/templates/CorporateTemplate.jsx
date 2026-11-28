function CorporateTemplate({profile, projects, skills}){
    const name= profile.fullName || 'Your Name'

    return (

        <>
        <section className="portfolio-hero" id="about">
            {profile.image && (
                <img 
                src = {profile.image}
                alt={name}
                className="portfolio-image"
                />
            )}

             <p className="portfolio-label">PROFESSIONAL PROFILE</p>

             <h1>{name}</h1>

             <h3>{profile.title || 'Developer'}</h3>

             <p className="portfolio-bio">
                {profile.bio || 'Welcome to my digital world.'}
             </p>

             <div className="portfolio-links">
             {profile.github && (
                <a href={profile.github} target="_blank" rel="noreferrer">
                    Github ↗
                </a>
             )}

             {profile.linkedin && (
                <a href={profile.linkedin} target="_blank" rel="noreferrer">
                    LinkedIn ↗
                </a>
             )}

             {profile.resume && (
                <a href = {profile.resume} target="_blank" rel="noreferrer">
                    Resume ↗
                </a>
             )}
            </div>
        </section>

        <section className="portfolio-section" id="skills">
            <h2>Professional Skills</h2>
            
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

        <section className="portfolio-section" id="projects">
            <h2>Selected Projects</h2>
            
            <div className="portfolio-projects">
                 {projects.length > 0 ? (
                    projects.map((project) => (
                        <div
                            className="portfolio-project"
                            key={project._id || project.id || project.title}
                            >
                                {project.screenshot && (
                                    <img  
                                         src={project.screenshot}
                                         alt={project.title}
                                         />
                                )}

                                <h3>{project.title}</h3>
                                <p>{project.description}</p>

                                <div className="portfolio-tech">
                                    {(Array.isArray(project.techStack)
                                    ? project.techStack 
                                    : (project.techStack || '').split(',')
                                ).map((tech, index) => (
                                    <span key={index}>{String(tech).trim()}</span>
                                ))}
                            </div>

                            <div className="portfolio-links">
                                {project.github && (
                                    <a href={project.github} target="_blank" rel="noreferrer">
                                        GitHub ↗
                                    </a>
                                )}

                                {project.live && (
                                    <a href={project.live} target="_blank" rel="noreferrer">
                                        Live Demo ↗
                                    </a>
                                )}
                            </div>
                            </div>
                    ))
                 ) : (
                    <p>No projects added yet</p>
                 )}
            </div>
        </section>
        </>
    )
}

export default CorporateTemplate 