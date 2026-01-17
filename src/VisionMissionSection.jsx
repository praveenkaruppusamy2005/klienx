import React from 'react';
import './VisionMissionSection.css';

const VisionMissionSection = () => {
  return (
    <section className="vision-mission-section" id="vision">
      <div className="section-container">    
        <div className="cards-container">
          <div className="card vision-card">
            <div className="card-decoration">
              <div className="card-number">01</div>
            </div>
            <h3 className="card-title">Vision</h3>
            <p className="card-text">
              To be a trusted on demand engineering partner that bridges ambitious ideas and technical reality. We operate as a tightly integrated engineering unit, delivering the security, speed, and execution quality of an in house team with the flexibility of a modern, distributed workforce.
            </p>
            <div className="card-footer">
              <div className="card-accent-line"></div>
            </div>
          </div>

          <div className="card mission-card">
            <div className="card-decoration">
              <div className="card-number">02</div>
            </div>
            <h3 className="card-title">Mission</h3>
            <p className="card-text">
             We provide immediate, high caliber engineering support to companies facing staffing constraints or complex delivery challenges. Deploying as a pre integrated, cross functional team across strategy, development, infrastructure, quality assurance, and delivery management, we take end to end ownership of the software lifecycle. Our focus is to ship secure, production ready systems that enable clients to scale efficiently without the delays of recruitment or the risks of fragmented freelance execution.
            </p>
            <div className="card-footer">
              <div className="card-accent-line"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default VisionMissionSection;