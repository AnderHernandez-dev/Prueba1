import React from 'react';
import './WelcomeCard.css';
import gojo from '../img/gojo.jpg';

const WelcomeCard = ({ onNext }) => {
  const emojis = ['✨', '🌟', '💫', '⭐', '🌠', '🎭', '🎪', '🎨', '🎬', '🎼', '🎹', '🎺', '🎻', '🎸', '🥁', '🎧', '🎤', '🎮', '🎯', '🎲', '🃏', '🎰', '🧩', '🎁', '🎀', '🎊', '🎉', '🎈', '🏆', '🥇', '🏅', '🎖️', '💎', '👑', '💍', '🌹', '🥀', '🌺', '🌸', '🌼', '🌻', '🦋', '🦚', '🦩', '🦢'];

  return (
    <div className="welcome-container">
      <div className="card-wrapper">
        <div className="decorative-corner corner-tl"></div>
        <div className="decorative-corner corner-tr"></div>
        <div className="decorative-corner corner-bl"></div>
        <div className="decorative-corner corner-br"></div>
        
        <div className="card-content-grid">
          <div className="phrase-section">
            <div className="ornament-top">◇</div>
            <h1 className="elegant-phrase">
              La elegancia no es destacar,
              <span className="phrase-accent"> sino ser recordado</span>
            </h1>
            <p className="sub-phrase">Un viaje que apenas comienza...</p>
            <div className="ornament-bottom">◇</div>
          </div>
          
          <div className="image-section">
            <div className="image-frame">
              <div className="image-placeholder">
                <svg className="placeholder-icon">
                  <path d="" 
                    stroke="currentColor" 
                    strokeWidth="2" 
                    strokeLinecap="round" 
                    strokeLinejoin="round"/>
                </svg>
                <img src={gojo} alt="imagen" />
              </div>
            </div>
          </div>
        </div>

        <div className="emojis-section">
          <div className="emojis-grid">
            {emojis.map((emoji, index) => (
              <span 
                key={index} 
                className="emoji-item"
                style={{ 
                  animationDelay: `${index * 0.05}s`,
                  '--emoji-index': index 
                }}
              >
                {emoji}
              </span>
            ))}
          </div>
        </div>

        <button className="cta-button" onClick={onNext}>
          <span className="button-text">Adelante</span>
          <span className="button-arrow">→</span>
          <div className="button-shine"></div>
        </button>
      </div>

      {/* Ambient light effects */}
      <div className="ambient-light light-1"></div>
      <div className="ambient-light light-2"></div>
    </div>
  );
};

export default WelcomeCard;
