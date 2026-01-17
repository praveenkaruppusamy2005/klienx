import './App.css'
import { useEffect, useState } from 'react'
import HeroSection from './HeroSection'
import VisionMissionSection from './VisionMissionSection'
import SkillsSection from './SkillsSection'
import ProjectsSection from './ProjectsSection'
import TeamSection from './TeamSection'
import GallerySection from './GallerySection'

function App() {
  const [activeTab, setActiveTab] = useState('skills')
  const [selectedProject, setSelectedProject] = useState(null)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  const projectDetails = {
    1: {
      title: "Autonomous Code Synthesis Core",
      description: "An advanced multi-agent AI ecosystem designed to autonomously handle the entire software development lifecycle. It translates high-level user goals into executable, validated code by orchestrating specialized agents for planning, coding, and debugging. The system features a self-healing mechanism that iteratively fixes errors and optimizes performance, ensuring robust production-ready outputs.",
      tags: ["Python", "OpenAI", "Agentic AI", "Self-Healing"],
      teamContributions: [
        {
          name: "Srinath V",
          role: "Architected the multi-agent orchestration layer and implemented the self-healing feedback loops.",
          avatar: "https://leaps-and-bounds.netlify.app/assets/srinathv-kREQbFgs.png"
        },
        {
          name: "Girish J",
          role: "Architected the multi-agent orchestration layer and implemented the self-healing feedback loops.",
          avatar: "https://leaps-and-bounds.netlify.app/assets/girish-D3-sE9pj.jpg"
        },
        {
          name: "Praveen Karuppusamy",
          role: "Managed the deployment pipeline and validated the system against complex coding benchmarks.",
          avatar: "https://leaps-and-bounds.netlify.app/assets/karuppu-CqRXM-5C.jpg"
        },
        {
          name: "Nekha J",
          role: "Designed the user flow for Goal-to-Code transformation and visualized the agent decision trees.",
          avatar: "https://leaps-and-bounds.netlify.app/assets/nekha-BLLUYLwu.jpg"
        },
        {
          name: "Arunmukhesh V",
          role: "Integrated support for dynamic LLM switching (OpenAI/Groq) and optimized token usage for cost efficiency.",
          avatar: "https://leaps-and-bounds.netlify.app/assets/mukhesh-DotWfELP.jpg"
        }
      ]
    },
    2: {
      title: "Cognitive Research & Summarization Vector",
      description: "A sophisticated intelligence gathering system that monitors and synthesizes expert academic research in LLM security and AI research, by deploying autonomous crawler agents across repositories like arXiv, GitHub, and academic databases. The system provides real-time insights and trend analysis for strategic decision-making.",
      tags: ["Python", "CrewAI", "Google Gemini API"],
      teamContributions: [
        {
          name: "Srinath V",
          role: "Built the frontend for the daily digest archive and email preference settings.",
          avatar: "https://leaps-and-bounds.netlify.app/assets/srinathv-kREQbFgs.png"
        },
        {
          name: "Girish J",
          role: "Developed the specialized retrieval agents for arXiv, WANN, and SSRN using Python.",
          avatar: "https://leaps-and-bounds.netlify.app/assets/girish-D3-sE9pj.jpg"
        },
        {
          name: "Praveen Karuppusamy",
          role: "Contributed the research sources list and verified the quality of autonomous summaries.",
          avatar: "https://leaps-and-bounds.netlify.app/assets/karuppu-CqRXM-5C.jpg"
        },
        {
          name: "Nekha J",
          role: "Created the layout for the automated HTML emails to ensure high readability on all devices.",
          avatar: "https://leaps-and-bounds.netlify.app/assets/nekha-BLLUYLwu.jpg"
        },
        {
          name: "Arunmukhesh V",
          role: "Implemented the summarization logic using Google Gemini API over the automated email delivery system.",
          avatar: "https://leaps-and-bounds.netlify.app/assets/mukhesh-DotWfELP.jpg"
        }
      ]
    },
    3: {
      title: "Semantic Document Intelligence Matrix",
      description: "A hybrid Retrieval Augmented Generation (RAG) platform that solves the challenge of querying static PDF documents. It combines vector database indexing with dynamic web scraping fallbacks to ensure comprehensive information retrieval and accurate response generation.",
      tags: ["FastAPI", "RAG", "Vector DB", "LLM"],
      teamContributions: [
        {
          name: "Srinath V",
          role: "Developed the Monk Discipline safety gate logic.",
          avatar: "https://leaps-and-bounds.netlify.app/assets/srinathv-kREQbFgs.png"
        },
        {
          name: "Girish J",
          role: "Implemented the chaos injection engine for distributed systems.",
          avatar: "https://leaps-and-bounds.netlify.app/assets/girish-D3-sE9pj.jpg"
        },
        {
          name: "Praveen Karuppusamy",
          role: "Integrated full-stack tools and RBAC for experiment governance.",
          avatar: "https://leaps-and-bounds.netlify.app/assets/karuppu-CqRXM-5C.jpg"
        },
        {
          name: "Nekha J",
          role: "Built the adversarial intelligence engine for edge-case generation.",
          avatar: "https://leaps-and-bounds.netlify.app/assets/nekha-BLLUYLwu.jpg"
        },
        {
          name: "Arunmukhesh V",
          role: "Designed the resilience scoring algorithm and dashboard.",
          avatar: "https://leaps-and-bounds.netlify.app/assets/mukhesh-DotWfELP.jpg"
        }
      ]
    },
    4: {
      title: "Algorithmic Procurement Negotiation Nexus",
      description: "An intelligent automation tool that revolutionizes the procurement process by analyzing requirements and generating structured Request for Quotation (RFQ) documents. Leveraging LLMs, it parses historical data and project constraints to create professional, industry-standard RFQs. This reduces manual drafting time and ensures consistency, accuracy, and compliance in vendor communications.",
      tags: ["Multi-Agent", "LLM", "Document Analysis"],
      teamContributions: [
        {
          name: "Srinath V",
          role: "Developed the form-based interface for reporting initial RFQ requirements and constraints.",
          avatar: "https://leaps-and-bounds.netlify.app/assets/srinathv-kREQbFgs.png"
        },
        {
          name: "Girish J",
          role: "Built the logic for extracting specifications from past RFQ and reference documents.",
          avatar: "https://leaps-and-bounds.netlify.app/assets/girish-D3-sE9pj.jpg"
        },
        {
          name: "Praveen Karuppusamy",
          role: "Validated the generated RFQs against industry standards and ensured data privacy.",
          avatar: "https://leaps-and-bounds.netlify.app/assets/karuppu-CqRXM-5C.jpg"
        },
        {
          name: "Nekha J",
          role: "Designed the final RFQ output template to ensure professional formatting of generated RFQs.",
          avatar: "https://leaps-and-bounds.netlify.app/assets/nekha-BLLUYLwu.jpg"
        },
        {
          name: "Arunmukhesh V",
          role: "Orchestrated the collaboration between specialized agents to different sections of the RFQ.",
          avatar: "https://leaps-and-bounds.netlify.app/assets/mukhesh-DotWfELP.jpg"
        }
      ]
    },
    5: {
      title: "Neural-Sync Enterprise Mirror",
      description: "This platform acts as a background-running neuromorphic digital twin that observes daily company activity and learns the owner's decision patterns. It emulates human memory by linking context over time, storing meaning rather than just raw logs. The system identifies organizational weak points and alignment with business goals through internal agent debate. Insights are delivered proactively through voice and chat interfaces to ensure continuous understanding. It is built for enterprise trust with zero-trust access and a separate encrypted database for every company.",
      tags: ["Cognitive Engine", "Neuromorphic Memory", "Multi-agent System", "CRM & Finance Integrations", "Voice & Chat Interface", "Zero-Trust Security"],
      teamContributions: [
        {
          name: "Srinath V",
          role: "Designed the neuromorphic memory architecture for context retention.",
          avatar: "https://leaps-and-bounds.netlify.app/assets/srinathv-kREQbFgs.png"
        },
        {
          name: "Girish J",
          role: "Implemented the zero-trust security model and encrypted database sharding.",
          avatar: "https://leaps-and-bounds.netlify.app/assets/girish-D3-sE9pj.jpg"
        },
        {
          name: "Praveen Karuppusamy",
          role: "Integrated CRM and Finance API connectors for seamless data flow.",
          avatar: "https://leaps-and-bounds.netlify.app/assets/karuppu-CqRXM-5C.jpg"
        },
        {
          name: "Nekha J",
          role: "Created the internal agent debate logic for organizational insight generation.",
          avatar: "https://leaps-and-bounds.netlify.app/assets/nekha-BLLUYLwu.jpg"
        },
        {
          name: "Arunmukhesh V",
          role: "Developed the voice interface and real-time chat integrations.",
          avatar: "https://leaps-and-bounds.netlify.app/assets/mukhesh-DotWfELP.jpg"
        }
      ]
    },
    6: {
      title: "Agentic Full-Stack Synthesis Engine",
      description: "This AI-driven platform functions as a virtual software engineering team to transform natural language prompts into production-ready web applications. It follows a 'Clarity before Code' philosophy, using specialized agents to resolve ambiguity through intelligent questioning before any development begins. The system designs enterprise-ready technical architectures first, defining APIs and data models upfront. Development is then executed in parallel across frontend, backend, and database agents to maximize productivity. It features an automated quality loop (Build, Test, Fix, Stabilize) and full CI/CD deployment.",
      tags: ["React & NextJs", "Node.js & Python", "SQL & NoSQL", "Master Orchestrator Agent", "Database & Cloud Infra"],
      teamContributions: [
        {
          name: "Srinath V",
          role: "Architected the 'Clarity before Code' questioning engine.",
          avatar: "https://leaps-and-bounds.netlify.app/assets/srinathv-kREQbFgs.png"
        },
        {
          name: "Girish J",
          role: "Built the parallel execution pipeline for frontend and backend agents.",
          avatar: "https://leaps-and-bounds.netlify.app/assets/girish-D3-sE9pj.jpg"
        },
        {
          name: "Praveen Karuppusamy",
          role: "Optimized the database schema generation and cloud infrastructure logic.",
          avatar: "https://leaps-and-bounds.netlify.app/assets/karuppu-CqRXM-5C.jpg"
        },
        {
          name: "Nekha J",
          role: "Implemented the real-time build status dashboard.",
          avatar: "https://leaps-and-bounds.netlify.app/assets/nekha-BLLUYLwu.jpg"
        },
        {
          name: "Arunmukhesh V",
          role: "Designed the automated quality loop and CI/CD integration.",
          avatar: "https://leaps-and-bounds.netlify.app/assets/mukhesh-DotWfELP.jpg"
        }
      ]
    },
    7: {
      title: "Adversarial Resilience & Chaos Simulator",
      description: "This platform strengthens system reliability by safely simulating real-world failures and adversarial behavior within distributed microservices. It utilizes an intelligence engine that thinks like a malicious actor or careless developer to generate edge-condition test scenarios. A core 'Monk Discipline' controller enforces safety gates, blast radius rules, and emergency kill switches to prevent actual outages. The system continuously learns from outcome patterns to recommend architecture hardening and security improvements. It provides detailed resilience scoring by evaluating factors like data integrity and alert effectiveness.",
      tags: ["Adversarial Intelligence Engine", "Chaos Injection Engine", "Telemetry Collector", "Chaos Orchestrator", "RBAC & Audit Trails"],
      teamContributions: [
        {
          name: "Srinath V",
          role: "Developed the Monk Discipline safety gate logic.",
          avatar: "https://leaps-and-bounds.netlify.app/assets/srinathv-kREQbFgs.png"
        },
        {
          name: "Girish J",
          role: "Implemented the chaos injection engine for distributed systems.",
          avatar: "https://leaps-and-bounds.netlify.app/assets/girish-D3-sE9pj.jpg"
        },
        {
          name: "Praveen Karuppusamy",
          role: "Integrated full-stack tools and RBAC for experiment governance.",
          avatar: "https://leaps-and-bounds.netlify.app/assets/karuppu-CqRXM-5C.jpg"
        },
        {
          name: "Nekha J",
          role: "Built the adversarial intelligence engine for edge-case generation.",
          avatar: "https://leaps-and-bounds.netlify.app/assets/nekha-BLLUYLwu.jpg"
        },
        {
          name: "Arunmukhesh V",
          role: "Designed the resilience scoring algorithm and dashboard.",
          avatar: "https://leaps-and-bounds.netlify.app/assets/mukhesh-DotWfELP.jpg"
        }
      ]
    },
    8: {
      title: "Autonomous Governance & Action Orchestrator",
      description: "This enterprise-grade platform transforms raw operational data into compliant, explainable, and autonomous actions. It addresses fragmented intelligence by normalizing data from PDFs, emails, and databases into actionable insights with full audit trails. The architecture uses specialized agents (Sentinel, Reviewer, and Planning) that collaborate to mirror real-world organizational roles. Decisions are validated against business rules and domain constraints to ensure governance and prevent compliance violations. The system supports both fully autonomous execution and human-in-the-loop models for high-stakes decisions.",
      tags: ["LLM Selection & Routing", "Knowledge Graphs", "LangGraph & LangSmith", "Automated Action Layer", "Jira/Docker/AWS Integration"],
      teamContributions: [
        {
          name: "Srinath V",
          role: "Designed the multi-agent collaboration workflow (Sentinel, Reviewer, Planning).",
          avatar: "https://leaps-and-bounds.netlify.app/assets/srinathv-kREQbFgs.png"
        },
        {
          name: "Girish J",
          role: "Implemented the knowledge graph normalization for unstructured data.",
          avatar: "https://leaps-and-bounds.netlify.app/assets/girish-D3-sE9pj.jpg"
        },
        {
          name: "Praveen Karuppusamy",
          role: "Integrated Jira, Docker and AWS connectors for seamless data flow.",
          avatar: "https://leaps-and-bounds.netlify.app/assets/karuppu-CqRXM-5C.jpg"
        },
        {
          name: "Nekha J",
          role: "Developed the human-in-the-loop interface for high-stakes decisions.",
          avatar: "https://leaps-and-bounds.netlify.app/assets/nekha-BLLUYLwu.jpg"
        },
        {
          name: "Arunmukhesh V",
          role: "Built the compliance validation engine against business rules.",
          avatar: "https://leaps-and-bounds.netlify.app/assets/mukhesh-DotWfELP.jpg"
        }
      ]
    }
  }

  const openModal = (projectId) => {
    setSelectedProject(projectId)
    setIsModalOpen(true)
  }

  const closeModal = () => {
    setIsModalOpen(false)
    setSelectedProject(null)
  }

  useEffect(() => {
    // Handle navbar active states
    const handleScroll = () => {
      const sections = ['home', 'vision', 'skills', 'projects', 'team', 'gallery']
      const navLinks = document.querySelectorAll('.nav-links a')
      
      let current = ''
      sections.forEach(sectionId => {
        const section = document.getElementById(sectionId)
        if (section) {
          const sectionTop = section.offsetTop - 150
          const sectionHeight = section.offsetHeight
          if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
            current = sectionId
          }
        }
      })
      
      navLinks.forEach(link => {
        link.classList.remove('active')
        if (link.getAttribute('href') === `#${current}`) {
          link.classList.add('active')
        }
      })
    }
    
    window.addEventListener('scroll', handleScroll)
    handleScroll() // Call once to set initial state
    
    return () => {
      window.removeEventListener('scroll', handleScroll)
    }
  }, [])

  const handleTabClick = (tabName) => {
    setActiveTab(tabName)
  }

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen)
  }

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false)
  }

  return (
    <div className="App">
      <nav className="navbar">
        <div className="nav-brand">
          <div className="logo">
            <span className="logo-icon">K</span>
            <span className="brand-name">KLEINX</span>
          </div>
        </div>
        <button className="hamburger" onClick={toggleMobileMenu} aria-label="Toggle menu">
          <span className={`hamburger-line ${isMobileMenuOpen ? 'open' : ''}`}></span>
          <span className={`hamburger-line ${isMobileMenuOpen ? 'open' : ''}`}></span>
          <span className={`hamburger-line ${isMobileMenuOpen ? 'open' : ''}`}></span>
        </button>
        <div className={`nav-links ${isMobileMenuOpen ? 'mobile-open' : ''}`}>
          <a href="#home" className="nav-pill active" onClick={closeMobileMenu}>Home</a>
          <a href="#vision" onClick={closeMobileMenu}>Vision</a>
          <a href="#skills" onClick={closeMobileMenu}>Skills</a>
          <a href="#projects" onClick={closeMobileMenu}>Projects</a>
          <a href="#team" onClick={closeMobileMenu}>Team</a>
          <a href="#gallery" onClick={closeMobileMenu}>Gallery</a>
        </div>
      </nav>

      <HeroSection />

      <VisionMissionSection />

      <SkillsSection activeTab={activeTab} handleTabClick={handleTabClick} />

      <ProjectsSection openModal={openModal} />

      <TeamSection />

      <GallerySection />

      {/* Project Modal */}
      {isModalOpen && selectedProject && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2 className="modal-title">{projectDetails[selectedProject].title}</h2>
              <button className="modal-close" onClick={closeModal}>×</button>
            </div>
            
            <div className="modal-body">
              <div className="modal-card">
                <div className="modal-tags">
                  {projectDetails[selectedProject].tags.map((tag, index) => (
                    <span key={index} className="modal-tag">{tag}</span>
                  ))}
                </div>
                
                <p className="modal-description">
                  {projectDetails[selectedProject].description}
                </p>
                
                <div className="team-contributions">
                  <h3 className="contributions-title">
                    TEAM CONTRIBUTIONS
                  </h3>
                  
                  <div className="team-grid">
                    {projectDetails[selectedProject].teamContributions.map((member, index) => (
                      <div key={index} className="team-member">
                        <div className="member-avatar">
                          <img src={member.avatar} alt={member.name} />
                        </div>
                        <div className="member-info">
                          <h4 className="member-name">{member.name}</h4>
                          <p className="member-role">{member.role}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default App