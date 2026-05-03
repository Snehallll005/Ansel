import React from 'react';

export const AnimatedVoting = () => (
  <div className="visualization-area">
    <div className="anim-ballot-box">
      <div className="anim-ballot-slot"></div>
    </div>
    <div className="anim-paper"></div>
  </div>
);

export const AnimatedQueue = () => (
  <div className="visualization-area" style={{ flexDirection: 'column', justifyContent: 'flex-end', overflow: 'hidden' }}>
    <div className="anim-person" style={{ animationDelay: '0s', background: 'var(--accent-primary)' }}></div>
    <div className="anim-person" style={{ animationDelay: '1s', background: 'var(--accent-secondary)' }}></div>
    <div className="anim-person" style={{ animationDelay: '2s', background: 'var(--accent-tertiary)' }}></div>
    <div style={{ width: '100%', height: '20px', background: 'rgba(255,255,255,0.1)', borderTop: '2px solid rgba(255,255,255,0.2)' }}></div>
  </div>
);

export const AnimatedSpeech = () => (
  <div className="visualization-area" style={{ position: 'relative' }}>
    <div style={{ 
      width: '60px', height: '80px', background: 'var(--accent-primary)', 
      borderRadius: '30px 30px 0 0', position: 'absolute', bottom: '20px' 
    }}>
      <div className="anim-speech-bubble" style={{ animationDelay: '0s', left: '-40px' }}>Vote!</div>
      <div className="anim-speech-bubble" style={{ animationDelay: '2s', left: '60px', top: '-10px' }}>Future!</div>
    </div>
    <div style={{ position: 'absolute', bottom: 0, width: '120px', height: '20px', background: 'rgba(255,255,255,0.2)', borderRadius: '10px 10px 0 0' }}></div>
  </div>
);

export const AnimatedStage = () => (
  <div className="visualization-area" style={{ flexDirection: 'column', justifyContent: 'flex-end' }}>
    <div style={{ display: 'flex', gap: '20px', marginBottom: '10px' }}>
      <div style={{ width: '20px', height: '20px', background: 'var(--accent-primary)', borderRadius: '50%', animation: 'float 2s infinite' }}></div>
      <div style={{ width: '20px', height: '20px', background: 'var(--accent-secondary)', borderRadius: '50%', animation: 'float 3s infinite', animationDelay: '0.5s' }}></div>
      <div style={{ width: '20px', height: '20px', background: 'var(--accent-primary)', borderRadius: '50%', animation: 'float 2.5s infinite', animationDelay: '1s' }}></div>
    </div>
    <div style={{ width: '80%', height: '40px', background: 'linear-gradient(to right, var(--accent-primary), var(--accent-secondary))', borderRadius: '10px 10px 0 0', position: 'relative' }}>
      <div style={{ position: 'absolute', top: '-20px', left: '50%', transform: 'translateX(-50%)', width: '40px', height: '60px', background: 'white', borderRadius: '20px 20px 0 0', opacity: 0.8 }}></div>
    </div>
  </div>
);

export const getVisualForType = (type) => {
  switch(type) {
    case 'voting': return <AnimatedVoting />;
    case 'queue': return <AnimatedQueue />;
    case 'speech': return <AnimatedSpeech />;
    case 'stage': return <AnimatedStage />;
    default: return <AnimatedVoting />;
  }
};
