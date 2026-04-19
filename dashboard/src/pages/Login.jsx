import React from 'react';

export default function Login() {
  return (
    <div className="login-body">
      <div className="login-card glass-panel">
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          width: '90px',
          height: '90px',
          margin: '0 auto 20px auto',
          borderRadius: '50%',
          boxShadow: '0 0 30px rgba(56, 189, 248, 0.35)'
        }}>
          <img src="/logo.png" alt="Aethex" style={{ width: '90px', height: '90px', borderRadius: '50%', objectFit: 'cover' }} />
        </div>
        <h2 className="brand-text-glow" style={{ margin: 0, paddingBottom: '5px' }}>AETHEX</h2>
        <p>Aethex Guild Management & Automation</p>
        
        <a href="/api/discord-login?callbackUrl=/" className="btn-discord" style={{ textDecoration: 'none' }}>
          <i className="fa-brands fa-discord"></i> Login with Discord
        </a>
      </div>
    </div>
  );
}

