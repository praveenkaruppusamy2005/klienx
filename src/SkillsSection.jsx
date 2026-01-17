import React from 'react';
import './SkillsSection.css';

const SkillsSection = ({ activeTab, handleTabClick }) => {
  return (
    <section className="skills-section" id="skills">
      <div className="section-container">
        <div className="skills-tabs">
          <button 
            className={`tab-button ${activeTab === 'skills' ? 'active' : ''}`}
            onClick={() => handleTabClick('skills')}
          >
            <span>SKILLS</span>
          </button>
          <button 
            className={`tab-button ${activeTab === 'tools' ? 'active' : ''}`}
            onClick={() => handleTabClick('tools')}
          >
            <span>TOOLS</span>
          </button>
        </div>

        <div className="skills-content">
          {activeTab === 'skills' && (
            <div className="skills-grid">
              <div className="skill-category">
                <div className="card-decoration">
                  <div className="card-number">01</div>
                </div>
                <h3 className="category-title">Development</h3>
                <div className="skill-cards">
                  <div className="skill-card">
                    <div className="skill-icon">
                      <img src="https://img.icons8.com/color/48/python--v1.png" alt="Python" />
                    </div>
                    <span className="skill-name">Python</span>
                  </div>
                  <div className="skill-card">
                    <div className="skill-icon">
                      <img src="https://img.icons8.com/color/48/javascript--v1.png" alt="JavaScript" />
                    </div>
                    <span className="skill-name">JavaScript</span>
                  </div>
                  <div className="skill-card">
                    <div className="skill-icon">
                      <img src="https://img.icons8.com/external-tal-revivo-color-tal-revivo/96/external-react-a-javascript-library-for-building-user-interfaces-logo-color-tal-revivo.png" alt="React" />
                    </div>
                    <span className="skill-name">React</span>
                  </div>
                  <div className="skill-card">
                    <div className="skill-icon">
                      <img src="https://img.icons8.com/external-tal-revivo-color-tal-revivo/96/external-react-a-javascript-library-for-building-user-interfaces-logo-color-tal-revivo.png" alt="React Native" />
                    </div>
                    <span className="skill-name">React Native</span>
                  </div>
                  <div className="skill-card">
                    <div className="skill-icon">
                      <img src="https://img.icons8.com/fluency/48/node-js.png" alt="Node.js" />
                    </div>
                    <span className="skill-name">Node.js</span>
                  </div>
                  <div className="skill-card">
                    <div className="skill-icon">
                      <img src="https://img.icons8.com/color/48/nextjs.png" alt="Next.js" />
                    </div>
                    <span className="skill-name">Next.js</span>
                  </div>
                  <div className="skill-card">
                    <div className="skill-icon">
                      <img src="https://go.dev/blog/go-brand/Go-Logo/PNG/Go-Logo_Aqua.png" alt="Go" />
                    </div>
                    <span className="skill-name">Go (Golang)</span>
                  </div>
                  <div className="skill-card">
                    <div className="skill-icon">
                      <img src="https://img.icons8.com/color/48/java-coffee-cup-logo--v1.png" alt="Java" />
                    </div>
                    <span className="skill-name">Java</span>
                  </div>
                </div>
              </div>

              <div className="skill-category">
                <div className="card-decoration">
                  <div className="card-number">02</div>
                </div>
                <h3 className="category-title">AI & Agents</h3>
                <div className="skill-cards">
                  <div className="skill-card">
                    <div className="skill-icon">
                      <img src="https://cdn.prod.website-files.com/68de1ee6d7c127849807d7a6/68de1ee6d7c127849807d7de_Frame.svg" alt="CrewAI" />
                    </div>
                    <span className="skill-name">CrewAI</span>
                  </div>
                  <div className="skill-card">
                    <div className="skill-icon">
                      <img src="https://img.icons8.com/fluency/48/pytorch.png" alt="PyTorch" />
                    </div>
                    <span className="skill-name">PyTorch</span>
                  </div>
                  <div className="skill-card">
                    <div className="skill-icon">
                      <img src="https://img.icons8.com/color/48/tensorflow.png" alt="TensorFlow" />
                    </div>
                    <span className="skill-name">TensorFlow</span>
                  </div>
                  <div className="skill-card">
                    <div className="skill-icon">
                      <img src="https://img.icons8.com/color/48/python--v1.png" alt="LangChain" />
                    </div>
                    <span className="skill-name">LangChain</span>
                  </div>
                  <div className="skill-card">
                    <div className="skill-icon">
                      <img src="https://img.icons8.com/color/48/python--v1.png" alt="LangGraph" />
                    </div>
                    <span className="skill-name">LangGraph</span>
                  </div>
                  <div className="skill-card">
                    <div className="skill-icon">
                      <img src="https://img.icons8.com/color/48/python--v1.png" alt="Deep Agents" />
                    </div>
                    <span className="skill-name">Deep Agents</span>
                  </div>
                  <div className="skill-card">
                    <div className="skill-icon">
                      <img src="https://img.icons8.com/ios/50/chatgpt.png" alt="OpenAI" />
                    </div>
                    <span className="skill-name">OpenAI</span>
                  </div>
                </div>
              </div>

              <div className="skill-category">
                <div className="card-decoration">
                  <div className="card-number">03</div>
                </div>
                <h3 className="category-title">Cloud & Infrastructure</h3>
                <div className="skill-cards">
                  <div className="skill-card">
                    <div className="skill-icon">
                      <img src="https://img.icons8.com/color/48/amazon-web-services.png" alt="AWS" />
                    </div>
                    <span className="skill-name">AWS</span>
                  </div>
                  <div className="skill-card">
                    <div className="skill-icon">
                      <img src="https://img.icons8.com/fluency/48/azure-1.png" alt="Azure" />
                    </div>
                    <span className="skill-name">Azure</span>
                  </div>
                  <div className="skill-card">
                    <div className="skill-icon">
                      <img src="https://img.icons8.com/color/48/google-cloud.png" alt="GCP" />
                    </div>
                    <span className="skill-name">GCP</span>
                  </div>
                  <div className="skill-card">
                    <div className="skill-icon">
                      <img src="https://img.icons8.com/fluency/48/docker.png" alt="Docker" />
                    </div>
                    <span className="skill-name">Docker</span>
                  </div>
                  <div className="skill-card">
                    <div className="skill-icon">
                      <img src="https://img.icons8.com/color/48/kubernetes.png" alt="Kubernetes" />
                    </div>
                    <span className="skill-name">Kubernetes</span>
                  </div>
                  <div className="skill-card">
                    <div className="skill-icon">
                      <img src="https://img.icons8.com/color/48/terraform.png" alt="Terraform" />
                    </div>
                    <span className="skill-name">Terraform</span>
                  </div>
                </div>
              </div>

              <div className="skill-category">
                <div className="card-decoration">
                  <div className="card-number">04</div>
                </div>
                <h3 className="category-title">Databases</h3>
                <div className="skill-cards">
                  <div className="skill-card">
                    <div className="skill-icon">
                      <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M17.193 9.555c-1.264-5.58-4.252-7.414-4.573-8.115-.28-.394-.53-.954-.735-1.44-.036.495-.055.685-.523 1.184-.723.566-4.438 3.682-4.74 10.02-.282 5.912 4.27 9.435 4.888 9.884l.07.05A73.49 73.49 0 0111.91 24h.481c.114-1.032.284-2.056.51-3.07.417-.296 5.17-3.972 4.292-11.375z" fill="#4db33d"/>
                      </svg>
                    </div>
                    <span className="skill-name">MongoDB</span>
                  </div>
                  <div className="skill-card">
                    <div className="skill-icon">
                      <img src="https://img.icons8.com/color/48/postgreesql.png" alt="PostgreSQL" />
                    </div>
                    <span className="skill-name">PostgreSQL</span>
                  </div>
                  <div className="skill-card">
                    <div className="skill-icon">
                      <img src="https://img.icons8.com/external-those-icons-flat-those-icons/96/external-MySQL-programming-and-development-those-icons-flat-those-icons.png" alt="MySQL" />
                    </div>
                    <span className="skill-name">MySQL</span>
                  </div>
                  <div className="skill-card">
                    <div className="skill-icon">
                      <img src="https://img.icons8.com/color/48/redis--v1.png" alt="Redis" />
                    </div>
                    <span className="skill-name">Redis</span>
                  </div>
                  <div className="skill-card">
                    <div className="skill-icon">
                      <img src="https://img.icons8.com/color/48/firebase.png" alt="Firebase" />
                    </div>
                    <span className="skill-name">Firebase</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'tools' && (
            <div className="skills-grid">
              <div className="skill-category">
                <div className="card-decoration">
                  <div className="card-number">01</div>
                </div>
                <h3 className="category-title">Essential Tools</h3>
                <div className="skill-cards">
                  <div className="skill-card">
                    <div className="skill-icon">
                      <img src="https://img.icons8.com/color/48/figma--v1.png" alt="Figma" />
                    </div>
                    <span className="skill-name">Figma</span>
                  </div>
                  <div className="skill-card">
                    <div className="skill-icon">
                      <img src="https://img.icons8.com/fluency/48/canva.png" alt="Canva" />
                    </div>
                    <span className="skill-name">Canva</span>
                  </div>
                  <div className="skill-card">
                    <div className="skill-icon">
                      <img src="https://img.icons8.com/color/48/git.png" alt="Git" />
                    </div>
                    <span className="skill-name">Git</span>
                  </div>
                  <div className="skill-card">
                    <div className="skill-icon">
                      <img src="https://img.icons8.com/material-outlined/24/github.png" alt="GitHub" />
                    </div>
                    <span className="skill-name">GitHub</span>
                  </div>
                  <div className="skill-card">
                    <div className="skill-icon">
                      <img src="https://img.icons8.com/color/48/flutter.png" alt="Flutter" />
                    </div>
                    <span className="skill-name">Flutter</span>
                  </div>
                  <div className="skill-card">
                    <div className="skill-icon">
                      <img src="https://cdn.worldvectorlogo.com/logos/cloudcraft.svg" alt="Cloudcraft" />
                    </div>
                    <span className="skill-name">Cloudcraft</span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;