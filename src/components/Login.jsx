import React, { useState } from 'react';
import { Fingerprint, ArrowRight } from 'lucide-react';
import '../App.css';

const Login = ({ onLogin }) => {
  const [name, setName] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (name.trim()) {
      setIsSubmitting(true);
      // Simulate network request for visual effect
      setTimeout(() => {
        onLogin(name);
      }, 1000);
    }
  };

  return (
    <div className="login-container">
      {/* Decorative background elements */}
      <div className="login-bg-shape shape-1 animate-float"></div>
      <div className="login-bg-shape shape-2" style={{ animation: 'float 8s ease-in-out infinite reverse' }}></div>
      <div className="login-bg-shape shape-3" style={{ animation: 'spin-slow 20s linear infinite' }}></div>

      <div className="login-card glass-panel animate-fade-in">
        <div className="login-header">
          <div className="login-icon-wrapper">
            <Fingerprint size={48} className="text-gradient" />
          </div>
          <h1 className="login-title">
            Unlock <span className="text-gradient">Democracy</span>
          </h1>
          <p className="login-subtitle">Identify yourself to enter the interactive election assistant</p>
        </div>

        <form onSubmit={handleSubmit} className="login-form">
          <div className="input-group">
            <input 
              type="text" 
              placeholder="Enter your name" 
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="login-input"
              required
            />
            <div className="input-highlight"></div>
          </div>
          
          <button 
            type="submit" 
            className={`login-button ${isSubmitting ? 'submitting' : ''}`}
            disabled={!name.trim() || isSubmitting}
          >
            <span className="button-text">{isSubmitting ? 'Authenticating...' : 'Enter System'}</span>
            {!isSubmitting && <ArrowRight size={20} className="button-icon" />}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;
