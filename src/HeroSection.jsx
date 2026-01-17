import React from 'react';
import './HeroSection.css';

const HeroSection = () => {
  return (
    <main className="hero-section" id="home">
      <div className="hero-content">
        <div className="hero-title">
          <span className="letter">K</span>
          <span className="letter">L</span>
          <span className="letter">E</span>
          <span className="letter">I</span>
          <span className="letter letter-n">N</span>
          <span className="letter">X</span>
        </div>
        <div className="hero-tagline">
          <p className="tagline-line">WE DON'T BUILD <span className="highlight-box">IDEAS</span></p>
          <p className="tagline-line">WE AWAKEN THEM</p>
        </div>
      </div>
      
      <div className="design-elements">
        <div className="floating-circle circle-1"></div>
        <div className="floating-circle circle-2"></div>
        <div className="floating-triangle triangle-1"></div>
        <div className="floating-hexagon hexagon-1"></div>
        <div className="floating-line line-1"></div>
        <div className="floating-line line-2"></div>
        <div className="floating-dot dot-1"></div>
        <div className="floating-dot dot-2"></div>
        <div className="floating-dot dot-3"></div>
      </div>
      
      <div className="shapes-container">
      </div>
      
      <div className="scroll-indicator">
        <div className="scroll-dot"></div>
      </div>
    </main>
  );
};

export default HeroSection;