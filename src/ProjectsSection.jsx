import React from 'react';
import './ProjectsSection.css';

const ProjectsSection = ({ openModal }) => {
  return (
    <section className="projects-section" id="projects">
      <div className="section-container">
        <div className="projects-header">
          <h2 className="projects-title">Our Work</h2>
          <p className="projects-subtitle">Innovative solutions and technical breakthroughs</p>
        </div>
        
        <div className="projects-creative-layout">
          {/* Connecting Lines SVG */}
          <svg className="connecting-lines" viewBox="0 0 1000 600" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="dots" patternUnits="userSpaceOnUse" width="8" height="8">
                <circle cx="4" cy="4" r="1" fill="rgba(0,0,0,0.2)"/>
              </pattern>
            </defs>
            
            {/* Connecting paths */}
            <path d="M 250 140 Q 350 160 500 190" stroke="rgba(0,0,0,0.1)" strokeWidth="2" fill="none" strokeDasharray="5,5"/>
            <path d="M 500 190 Q 650 160 750 140" stroke="rgba(0,0,0,0.1)" strokeWidth="2" fill="none" strokeDasharray="5,5"/>
            <path d="M 250 140 Q 220 200 250 360" stroke="rgba(0,0,0,0.1)" strokeWidth="2" fill="none" strokeDasharray="5,5"/>
            <path d="M 500 190 Q 470 250 500 410" stroke="rgba(0,0,0,0.1)" strokeWidth="2" fill="none" strokeDasharray="5,5"/>
            <path d="M 750 140 Q 780 200 750 360" stroke="rgba(0,0,0,0.1)" strokeWidth="2" fill="none" strokeDasharray="5,5"/>
            <path d="M 250 360 Q 350 380 500 410" stroke="rgba(0,0,0,0.1)" strokeWidth="2" fill="none" strokeDasharray="5,5"/>
            <path d="M 500 410 Q 650 380 750 360" stroke="rgba(0,0,0,0.1)" strokeWidth="2" fill="none" strokeDasharray="5,5"/>
          </svg>

          {/* Project Cards */}
          <div className="project-card blue-card card-01" onClick={() => openModal(1)}>
            <svg className="card-pin" width="32" height="32" viewBox="0 0 32 32">
              <defs>
                <radialGradient id="pinBlue" cx="50%" cy="30%">
                  <stop offset="0%" stopColor="#60a5fa" />
                  <stop offset="100%" stopColor="#2563eb" />
                </radialGradient>
              </defs>
              <ellipse cx="16" cy="28" rx="6" ry="2" fill="rgba(0,0,0,0.2)"/>
              <circle cx="16" cy="12" r="10" fill="url(#pinBlue)"/>
              <circle cx="16" cy="12" r="7" fill="#3b82f6"/>
              <rect x="14.5" y="18" width="3" height="12" fill="#1e40af" rx="1.5"/>
            </svg>
            
            <div className="card-logo blue-logo">
              <span className="card-logo-number">01</span>
            </div>

            <div className="card-content">
              <div className="card-number">01</div>
              <h3 className="card-title">Code Synthesis</h3>
              <p className="card-description">
                Multi-agent AI ecosystem designed to autonomously handle the entire software development lifecycle.
              </p>
            </div>
          </div>

          <div className="project-card red-card card-02" onClick={() => openModal(2)}>
            <svg className="card-pin" width="32" height="32" viewBox="0 0 32 32">
              <defs>
                <radialGradient id="pinRed" cx="50%" cy="30%">
                  <stop offset="0%" stopColor="#f87171" />
                  <stop offset="100%" stopColor="#dc2626" />
                </radialGradient>
              </defs>
              <ellipse cx="16" cy="28" rx="6" ry="2" fill="rgba(0,0,0,0.2)"/>
              <circle cx="16" cy="12" r="10" fill="url(#pinRed)"/>
              <circle cx="16" cy="12" r="7" fill="#ef4444"/>
              <rect x="14.5" y="18" width="3" height="12" fill="#991b1b" rx="1.5"/>
            </svg>
            
            <div className="card-logo red-logo">
              <span className="card-logo-number">02</span>
            </div>

            <div className="card-content">
              <div className="card-number">02</div>
              <h3 className="card-title">Research Vector</h3>
              <p className="card-description">
                Intelligence gathering system that monitors and synthesizes expert academic research.
              </p>
            </div>
          </div>

          <div className="project-card green-card card-03" onClick={() => openModal(3)}>
            <svg className="card-pin" width="32" height="32" viewBox="0 0 32 32">
              <defs>
                <radialGradient id="pinGreen" cx="50%" cy="30%">
                  <stop offset="0%" stopColor="#4ade80" />
                  <stop offset="100%" stopColor="#16a34a" />
                </radialGradient>
              </defs>
              <ellipse cx="16" cy="28" rx="6" ry="2" fill="rgba(0,0,0,0.2)"/>
              <circle cx="16" cy="12" r="10" fill="url(#pinGreen)"/>
              <circle cx="16" cy="12" r="7" fill="#22c55e"/>
              <rect x="14.5" y="18" width="3" height="12" fill="#15803d" rx="1.5"/>
            </svg>
            
            <div className="card-logo green-logo">
              <span className="card-logo-number">03</span>
            </div>

            <div className="card-content">
              <div className="card-number">03</div>
              <h3 className="card-title">Document Matrix</h3>
              <p className="card-description">
                Hybrid RAG platform that solves the challenge of querying static PDF documents.
              </p>
            </div>
          </div>

          <div className="project-card pink-card card-04" onClick={() => openModal(4)}>
            <svg className="card-pin" width="32" height="32" viewBox="0 0 32 32">
              <defs>
                <radialGradient id="pinPink" cx="50%" cy="30%">
                  <stop offset="0%" stopColor="#f472b6" />
                  <stop offset="100%" stopColor="#db2777" />
                </radialGradient>
              </defs>
              <ellipse cx="16" cy="28" rx="6" ry="2" fill="rgba(0,0,0,0.2)"/>
              <circle cx="16" cy="12" r="10" fill="url(#pinPink)"/>
              <circle cx="16" cy="12" r="7" fill="#ec4899"/>
              <rect x="14.5" y="18" width="3" height="12" fill="#9f1239" rx="1.5"/>
            </svg>
            
            <div className="card-logo pink-logo">
              <span className="card-logo-number">04</span>
            </div>

            <div className="card-content">
              <div className="card-number">04</div>
              <h3 className="card-title">Procurement Hub</h3>
              <p className="card-description">
                Intelligent automation tool that revolutionizes the procurement process.
              </p>
            </div>
          </div>

          <div className="project-card teal-card card-05" onClick={() => openModal(5)}>
            <svg className="card-pin" width="32" height="32" viewBox="0 0 32 32">
              <defs>
                <radialGradient id="pinTeal" cx="50%" cy="30%">
                  <stop offset="0%" stopColor="#2dd4bf" />
                  <stop offset="100%" stopColor="#0f766e" />
                </radialGradient>
              </defs>
              <ellipse cx="16" cy="28" rx="6" ry="2" fill="rgba(0,0,0,0.2)"/>
              <circle cx="16" cy="12" r="10" fill="url(#pinTeal)"/>
              <circle cx="16" cy="12" r="7" fill="#14b8a6"/>
              <rect x="14.5" y="18" width="3" height="12" fill="#115e59" rx="1.5"/>
            </svg>
            
            <div className="card-logo teal-logo">
              <span className="card-logo-number">05</span>
            </div>

            <div className="card-content">
              <div className="card-number">05</div>
              <h3 className="card-title">Neural Mirror</h3>
              <p className="card-description">
                Neuromorphic digital twin that observes daily company activity and learns patterns.
              </p>
            </div>
          </div>

          <div className="project-card cyan-card card-06" onClick={() => openModal(6)}>
            <svg className="card-pin" width="32" height="32" viewBox="0 0 32 32">
              <defs>
                <radialGradient id="pinCyan" cx="50%" cy="30%">
                  <stop offset="0%" stopColor="#22d3ee" />
                  <stop offset="100%" stopColor="#0891b2" />
                </radialGradient>
              </defs>
              <ellipse cx="16" cy="28" rx="6" ry="2" fill="rgba(0,0,0,0.2)"/>
              <circle cx="16" cy="12" r="10" fill="url(#pinCyan)"/>
              <circle cx="16" cy="12" r="7" fill="#06b6d4"/>
              <rect x="14.5" y="18" width="3" height="12" fill="#155e75" rx="1.5"/>
            </svg>
            
            <div className="card-logo cyan-logo">
              <span className="card-logo-number">06</span>
            </div>

            <div className="card-content">
              <div className="card-number">06</div>
              <h3 className="card-title">Stack Engine</h3>
              <p className="card-description">
                AI-driven platform that transforms natural language into production-ready applications.
              </p>
            </div>
          </div>

          <div className="project-card purple-card card-07" onClick={() => openModal(7)}>
            <svg className="card-pin" width="32" height="32" viewBox="0 0 32 32">
              <defs>
                <radialGradient id="pinPurple" cx="50%" cy="30%">
                  <stop offset="0%" stopColor="#a78bfa" />
                  <stop offset="100%" stopColor="#7c3aed" />
                </radialGradient>
              </defs>
              <ellipse cx="16" cy="28" rx="6" ry="2" fill="rgba(0,0,0,0.2)"/>
              <circle cx="16" cy="12" r="10" fill="url(#pinPurple)"/>
              <circle cx="16" cy="12" r="7" fill="#9333ea"/>
              <rect x="14.5" y="18" width="3" height="12" fill="#581c87" rx="1.5"/>
            </svg>
            
            <div className="card-logo purple-logo">
              <span className="card-logo-number">07</span>
            </div>

            <div className="card-content">
              <div className="card-number">07</div>
              <h3 className="card-title">Chaos Guard</h3>
              <p className="card-description">
                Platform that strengthens system reliability by simulating real-world failures.
              </p>
            </div>
          </div>

          <div className="project-card orange-card card-08" onClick={() => openModal(8)}>
            <svg className="card-pin" width="32" height="32" viewBox="0 0 32 32">
              <defs>
                <radialGradient id="pinOrange" cx="50%" cy="30%">
                  <stop offset="0%" stopColor="#fb923c" />
                  <stop offset="100%" stopColor="#ea580c" />
                </radialGradient>
              </defs>
              <ellipse cx="16" cy="28" rx="6" ry="2" fill="rgba(0,0,0,0.2)"/>
              <circle cx="16" cy="12" r="10" fill="url(#pinOrange)"/>
              <circle cx="16" cy="12" r="7" fill="#f97316"/>
              <rect x="14.5" y="18" width="3" height="12" fill="#9a3412" rx="1.5"/>
            </svg>
            
            <div className="card-logo orange-logo">
              <span className="card-logo-number">08</span>
            </div>

            <div className="card-content">
              <div className="card-number">08</div>
              <h3 className="card-title">Auto Governance</h3>
              <p className="card-description">
                Enterprise platform that transforms operational data into autonomous actions.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
