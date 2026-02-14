import React from 'react';
import './SuccessView.css';

const SuccessView = () => {
  return (
    <div className="success-container">
      <div className="success-content">
        {/* Animated geometric shapes */}
        <div className="geometric-bg">
          <div className="geo-shape shape-1"></div>
          <div className="geo-shape shape-2"></div>
          <div className="geo-shape shape-3"></div>
          <div className="geo-shape shape-4"></div>
        </div>

        {/* Main content */}
        <div className="reveal-wrapper">
          <div className="success-ornament ornament-top">
            <span className="ornament-line"></span>
            <span className="ornament-diamond">◆</span>
            <span className="ornament-line"></span>
          </div>

          <div className="success-message">
            <h1 className="success-title">
              <span className="title-line line-1">Todo salió</span>
              <span className="title-line line-2">
                <span className="word-accent">bien</span>
              </span>
            </h1>

            <div className="divider-elegant">
              <span className="divider-dot"></span>
              <span className="divider-line"></span>
              <span className="divider-dot"></span>
            </div>

            <h2 className="success-subtitle">
              Ahora viene 
              <span className="subtitle-emphasis">  lo real</span>
            </h2>
          </div>

          <div className="success-ornament ornament-bottom">
            <span className="ornament-line"></span>
            <span className="ornament-diamond">◆</span>
            <span className="ornament-line"></span>
          </div>

          {/* Floating particles */}
          <div className="particles-container">
            {[...Array(20)].map((_, i) => (
              <div 
                key={i} 
                className="particle"
                style={{
                  '--particle-delay': `${i * 0.2}s`,
                  '--particle-x': `${Math.random() * 100}%`,
                  '--particle-duration': `${3 + Math.random() * 4}s`
                }}
              ></div>
            ))}
          </div>
        </div>

        {/* Radial glow effect */}
        <div className="radial-glow"></div>
      </div>

      {/* Corner decorations */}
      <div className="corner-decoration corner-top-left">
        <svg viewBox="0 0 100 100" className="corner-svg">
          <path d="M 0,50 Q 0,0 50,0" fill="none" stroke="currentColor" strokeWidth="2"/>
          <circle cx="50" cy="0" r="3" fill="currentColor"/>
          <circle cx="0" cy="50" r="3" fill="currentColor"/>
        </svg>
      </div>
      
      <div className="corner-decoration corner-top-right">
        <svg viewBox="0 0 100 100" className="corner-svg">
          <path d="M 50,0 Q 100,0 100,50" fill="none" stroke="currentColor" strokeWidth="2"/>
          <circle cx="50" cy="0" r="3" fill="currentColor"/>
          <circle cx="100" cy="50" r="3" fill="currentColor"/>
        </svg>
      </div>
      
      <div className="corner-decoration corner-bottom-left">
        <svg viewBox="0 0 100 100" className="corner-svg">
          <path d="M 0,50 Q 0,100 50,100" fill="none" stroke="currentColor" strokeWidth="2"/>
          <circle cx="0" cy="50" r="3" fill="currentColor"/>
          <circle cx="50" cy="100" r="3" fill="currentColor"/>
        </svg>
      </div>
      
      <div className="corner-decoration corner-bottom-right">
        <svg viewBox="0 0 100 100" className="corner-svg">
          <path d="M 50,100 Q 100,100 100,50" fill="none" stroke="currentColor" strokeWidth="2"/>
          <circle cx="50" cy="100" r="3" fill="currentColor"/>
          <circle cx="100" cy="50" r="3" fill="currentColor"/>
        </svg>
      </div>
    </div>
  );
};

export default SuccessView;
