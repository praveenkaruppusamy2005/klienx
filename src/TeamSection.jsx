import React, { useState } from 'react';
import './TeamSection.css';

const TeamSection = () => {
  const [expandedMember, setExpandedMember] = useState(null);
  const [resumeModal, setResumeModal] = useState(null);

  const teamMembers = [
    {
      id: 1,
      name: "Srinath V",
      role: "Chief Architect",
      image: "https://leaps-and-bounds.netlify.app/assets/srinathv-kREQbFgs.png",
      badge: "Leader",
      description: "Leading the strategic architectural vision by bridging critical AI engineering and building robust social systems to fulfill the foundations of tomorrow.",
      skills: ["Chief Architect", "Agent AI", "LLM Fine-Tuning"],
      resume: "https://leaps-and-bounds.netlify.app/resumes/srinath.png",
      github: "https://github.com/SRINATH32197",
      linkedin: "https://www.linkedin.com/in/srinath-v-369v2220/",
      email: "mailto:srinath.v32197@gmail.com",
      whatsapp: "https://wa.me/918072232197?text=Hi%20Srinath%2C%20I%20came%20across%20your%20portfolio%20and%20would%20like%20to%20connect%20with%20you."
    },
    {
      id: 2,
      name: "Girish J",
      role: "Full-Stack Engineer",
      image: "https://leaps-and-bounds.netlify.app/assets/girish-D3-sE9pj.jpg",
      badge: "Innovator",
      description: "Transforming complex AI innovations into scalable technical solutions that bridge the gap between cutting-edge research and real-world applications.",
      skills: ["Stack Computing", "AI Ethics AI", "Agentic AI"],
      resume: "https://leaps-and-bounds.netlify.app/resumes/girish.png",
      github: "https://github.com/RISH-J-D",
      linkedin: "https://www.linkedin.com/in/girish-j-677758289/",
      email: "mailto:jk.girish2004@gmail.com",
      whatsapp: "https://wa.me/919042069557?text=Hi%20Girish%2C%20I%20came%20across%20your%20portfolio%20and%20would%20like%20to%20connect%20with%20you."
    },
    {
      id: 3,
      name: "Praveen Karuppusamy",
      role: "Full Stack Application Developer",
      image: "https://leaps-and-bounds.netlify.app/assets/karuppu-CqRXM-5C.jpg",
      badge: "Developer",
      description: "Passionate React Native & React Developer Ensuring Full-Stack Excellence through cross-platform Quality Assurance.",
      skills: ["React Native", "React JS", "Electron"],
      resume: "https://leaps-and-bounds.netlify.app/resumes/praveenkaruppusamy.png",
      github: "https://github.com/praveenkaruppusamy2005",
      linkedin: "https://www.linkedin.com/in/praveen-karuppusamy/",
      email: "mailto:ipraveen982005@gmail.com",
      whatsapp: "https://wa.me/919790002335?text=Hi%20Praveen%2C%20I%20came%20across%20your%20portfolio%20and%20would%20like%20to%20connect%20with%20you."
    },
    {
      id: 4,
      name: "Nekha J",
      role: "Software Engineer",
      image: "https://leaps-and-bounds.netlify.app/assets/nekha-BLLUYLwu.jpg",
      badge: "Visionary",
      description: "Overseeing the evolution of the software development lifecycle through a unique combination of algorithmic logic and strategic project governance.",
      skills: ["Specialized Systems", "UIUX AI", "Problem Solving"],
      resume: "https://leaps-and-bounds.netlify.app/resumes/nekha.png",
      github: "https://github.com/nekha01",
      linkedin: "https://www.linkedin.com/in/jnekha/",
      email: "mailto:jnekh2005@gmail.com",
      whatsapp: "https://wa.me/6581154989?text=Hi%20Nekha%2C%20I%20came%20across%20your%20portfolio%20and%20would%20like%20to%20connect%20with%20you."
    },
    {
      id: 5,
      name: "Arunmukhesh V",
      role: "Data Engineer",
      image: "https://leaps-and-bounds.netlify.app/assets/mukhesh-DotWfELP.jpg",
      badge: "Architect",
      description: "Fusing quantum-inspired digital theory by marrying the intersection of data engineering and high-performance system design.",
      skills: ["LLMs", "Go Software", "System Design"],
      resume: "https://leaps-and-bounds.netlify.app/resumes/arumukhesh.png",
      github: "https://github.com/mukhesh-7",
      linkedin: "https://www.linkedin.com/in/arumukhesh/",
      email: "mailto:arumukheshv@gmail.com",
      whatsapp: "https://wa.me/918056036519?text=Hi%20Arunmukhesh%2C%20I%20came%20across%20your%20portfolio%20and%20would%20like%20to%20connect%20with%20you."
    }
  ];

  const toggleMember = (memberId) => {
    setExpandedMember(expandedMember === memberId ? null : memberId);
  };

  const openResume = (e, resumeUrl) => {
    e.stopPropagation();
    setResumeModal(resumeUrl);
  };

  const closeResume = () => {
    setResumeModal(null);
  };

  const openInNewTab = (e) => {
    e.stopPropagation();
    window.open(resumeModal, '_blank');
  };

  return (
    <section className="team-section" id="team">
      <div className="section-container">
        <div className="team-carousel">
          {teamMembers.map((member) => (
            <div 
              key={member.id} 
              className={`team-card-compact ${expandedMember === member.id ? 'expanded' : ''}`}
              onClick={() => toggleMember(member.id)}
            >
              {expandedMember === member.id ? (
                // Expanded View
                <div className="team-card-expanded">
                  <div className="team-expanded-badge">{member.badge}</div>
                  <div className="team-expanded-image-container">
                    <img src={member.image} alt={member.name} className="team-expanded-image" />
                  </div>
                  <h3 className="team-expanded-name">{member.name}</h3>
                  <p className="team-expanded-role">{member.role}</p>
                  <p className="team-expanded-description">{member.description}</p>
                  <div className="team-expanded-skills">
                    {member.skills.map((skill, index) => (
                      <span key={index} className="team-skill-tag">{skill}</span>
                    ))}
                  </div>
                  <div className="team-expanded-actions">
                    <button className="team-action-btn resume-btn" onClick={(e) => openResume(e, member.resume)}>
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
                        <polyline points="14 2 14 8 20 8"/>
                      </svg>
                      Resume
                    </button>
                    <a href={member.github} target="_blank" rel="noopener noreferrer" className="team-action-btn icon-btn">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                      </svg>
                    </a>
                    <a href={member.linkedin} target="_blank" rel="noopener noreferrer" className="team-action-btn icon-btn">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.761 0 5-2.239 5-5v-14c0-2.761-2.239-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                      </svg>
                    </a>
                    <a href={member.whatsapp} target="_blank" rel="noopener noreferrer" className="team-action-btn icon-btn">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/>
                      </svg>
                    </a>
                    <a href={member.email} className="team-action-btn icon-btn">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                        <polyline points="22,6 12,13 2,6"/>
                      </svg>
                    </a>
                  </div>
                </div>
              ) : (
                // Collapsed View
                <>
                  <img src={member.image} alt={member.name} className="team-image-full" />
                  <div className="team-overlay">
                    <h3 className="team-name-compact">{member.name}</h3>
                    <p className="team-role-compact">{member.role}</p>
                  </div>
                </>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Resume Modal */}
      {resumeModal && (
        <div className="resume-modal-overlay" onClick={closeResume}>
          <div className="resume-modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="resume-close-btn" onClick={closeResume}>×</button>
            <button className="resume-open-tab-btn" onClick={openInNewTab}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
                <polyline points="15 3 21 3 21 9"/>
                <line x1="10" y1="14" x2="21" y2="3"/>
              </svg>
            </button>
            <div className="resume-image-container">
              <img src={resumeModal} alt="Resume" className="resume-image" />
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default TeamSection;