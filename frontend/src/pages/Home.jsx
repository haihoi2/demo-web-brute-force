import React from 'react';
import { useAuth } from '../context/AuthContext';
import { Rocket, ShieldCheck, Zap, Heart } from 'lucide-react';

const Home = () => {
  const { user } = useAuth();

  return (
    <div className="container">
      <div className="hero">
        <h2>Welcome to AuthDemo{user ? `, ${user.username}` : ''}!</h2>
        <p>
          We are thrilled to have you here. This is a simple, yet robust authentication
          scaffold built with Node.js, SQLite, and React.
        </p>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '1.5rem',
          marginTop: '3rem'
        }}>
          <div className="glass-panel" style={{ padding: '1.5rem' }}>
            <ShieldCheck size={32} color="var(--primary)" style={{ marginBottom: '1rem' }} />
            <h3>Secure</h3>
            <p style={{ fontSize: '0.9rem', marginTop: '0.5rem' }}>
              Passwords are hashed with bcrypt for maximum security.
            </p>
          </div>

          <div className="glass-panel" style={{ padding: '1.5rem' }}>
            <Zap size={32} color="#fbbf24" style={{ marginBottom: '1rem' }} />
            <h3>Fast</h3>
            <p style={{ fontSize: '0.9rem', marginTop: '0.5rem' }}>
              Built with Vite for an lightning-fast developer experience.
            </p>
          </div>

          <div className="glass-panel" style={{ padding: '1.5rem' }}>
            <Rocket size={32} color="#10b981" style={{ marginBottom: '1rem' }} />
            <h3>Modern</h3>
            <p style={{ fontSize: '0.9rem', marginTop: '0.5rem' }}>
              Glassmorphism design with a dark, professional aesthetic.
            </p>
          </div>
        </div>

        <div style={{ marginTop: '3rem', color: 'var(--text-muted)', fontSize: '0.9rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.4rem' }}>
          Made with <Heart size={14} color="#ef4444" fill="#ef4444" /> for modern web development.
        </div>
      </div>
    </div>
  );
};

export default Home;
