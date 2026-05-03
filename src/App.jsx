import React, { useState } from 'react';
import './index.css';
import './App.css';
import { electionSteps } from './data';
import { getVisualForType } from './components/AnimatedVisuals';
import Login from './components/Login';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userName, setUserName] = useState('');
  const [activeStepId, setActiveStepId] = useState(1);
  
  const activeStep = electionSteps.find(s => s.id === activeStepId);

  const handleLogin = (name) => {
    setUserName(name);
    setIsAuthenticated(true);
  };

  if (!isAuthenticated) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <div className="app-container animate-fade-in">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="animate-fade-in" style={{ animationDelay: '0.2s', marginBottom: '1rem' }}>
          <span className="glass-panel" style={{ padding: '0.5rem 1rem', borderRadius: '20px', fontSize: '0.9rem', border: '1px solid var(--accent-cyan)' }}>
            Welcome, <span style={{ color: 'var(--accent-cyan)', fontWeight: 'bold' }}>{userName}</span>
          </span>
        </div>
        <h1 className="hero-title animate-fade-in" style={{ animationDelay: '0.4s' }}>
          The Journey of <span className="text-gradient">Democracy</span>
        </h1>
        <p className="hero-subtitle animate-fade-in" style={{ animationDelay: '0.6s' }}>
          Explore the fascinating process of how leaders are elected. From the first voter registration to the final inauguration day.
        </p>
      </section>

      {/* Main Content Area */}
      <div className="container">
        <div className="main-content">
          
          {/* Left Sidebar: Timeline */}
          <div className="timeline-container animate-fade-in" style={{ animationDelay: '0.8s' }}>
            <div className="timeline-line"></div>
            {electionSteps.map((step) => (
              <div 
                key={step.id} 
                className={`timeline-item ${activeStepId === step.id ? 'active' : ''}`}
                onClick={() => setActiveStepId(step.id)}
              >
                <div className="timeline-node" style={activeStepId === step.id ? { borderColor: step.color, backgroundColor: step.color, boxShadow: `0 0 15px ${step.color}` } : {}}></div>
                <div className="timeline-content">
                  <h3 style={activeStepId === step.id ? { color: step.color } : {}}>{step.title}</h3>
                  <p>{step.subtitle}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Right Area: Detail View */}
          <div className="detail-view-container animate-fade-in" style={{ animationDelay: '1s' }}>
            {activeStep && (
              <div 
                className="glass-panel detail-card" 
                key={activeStep.id}
                style={{ borderColor: `rgba(${activeStep.colorRgb || '255,255,255'}, 0.2)` }}
              >
                {/* Background watermarked icon */}
                <activeStep.icon className="detail-card-bg-icon animate-float" style={{ color: activeStep.color }} />
                
                <div className="detail-content">
                  <div className="detail-header">
                    <div className="detail-icon-wrapper" style={{ color: activeStep.color, boxShadow: `inset 0 0 20px rgba(${activeStep.colorRgb || '255,255,255'}, 0.1), 0 0 20px rgba(${activeStep.colorRgb || '255,255,255'}, 0.2)` }}>
                      <activeStep.icon size={48} />
                    </div>
                    <h2 className="detail-title" style={{ color: activeStep.color }}>{activeStep.title}</h2>
                  </div>
                  
                  <p className="detail-description">{activeStep.description}</p>
                  
                  <ul className="detail-steps">
                    {activeStep.details.map((detail, idx) => (
                      <li key={idx} className="detail-step-item" style={{ borderColor: `rgba(${activeStep.colorRgb || '255,255,255'}, 0.1)` }}>
                        <div className="step-number" style={{ backgroundColor: activeStep.color, color: '#000', textShadow: 'none' }}>
                          {idx + 1}
                        </div>
                        <div className="step-text">
                          <h4 style={{ color: activeStep.color }}>{detail.title}</h4>
                          <p>{detail.desc}</p>
                        </div>
                      </li>
                    ))}
                  </ul>

                  {/* Animated Visuals */}
                  {getVisualForType(activeStep.animationType, activeStep.color)}
                </div>
              </div>
            )}
          </div>

        </div>
      </div>
    </div>
  );
}

export default App;
