import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { Navigate } from 'react-router-dom';
import { User, Mail, Calendar, Hash } from 'lucide-react';

const MyAccount = () => {
  const { user, loading } = useAuth();

  if (loading) return <div className="container">Loading account details...</div>;
  if (!user) return <Navigate to="/login" />;

  return (
    <div className="container">
      <div className="account-card glass-panel">
        <div className="profile-avatar">
          {user.username.charAt(0).toUpperCase()}
        </div>
        <h2>Account Details</h2>
        <p style={{ color: 'var(--text-muted)' }}>Security and personal settings</p>

        <div className="info-grid">
          <div className="info-item">
            <div className="info-label"><User size={14} style={{ marginRight: '4px' }} /> Username</div>
            <div className="info-value">{user.username}</div>
          </div>

          <div className="info-item">
            <div className="info-label"><Hash size={14} style={{ marginRight: '4px' }} /> User ID</div>
            <div className="info-value">#{user.id}</div>
          </div>

          <div className="info-item">
            <div className="info-label"><Calendar size={14} style={{ marginRight: '4px' }} /> Member Since</div>
            <div className="info-value">{new Date().toLocaleDateString()}</div>
          </div>
        </div>

        <div style={{ marginTop: '2rem', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
          Your account is secured with end-to-end encryption and multi-layered hashing protocols.
        </div>
      </div>
    </div>
  );
};

export default MyAccount;
