
import React, { useState } from 'react';
import { User, Bell, Palette, Shield, Settings } from 'lucide-react';

const TABS = [
  { id: 'profile', label: 'Profile', icon: User },
  { id: 'notifications', label: 'Notifications', icon: Bell },
  { id: 'appearance', label: 'Appearance', icon: Palette },
  { id: 'security', label: 'Security', icon: Shield }
];

const defaultSettings = {
  profile: {
    name: 'Aman Srivastava',
    email: 'aman@gmail.com',
    avatar: null
  },
  notifications: {
    email: true,
    autoSave: true
  },
  appearance: {
    darkMode: true,
    language: 'en'
  },
  security: {
    twoFactor: false
  }
};

const SettingsSection = () => {
  const [settings, setSettings] = useState(defaultSettings);
  const [activeTab, setActiveTab] = useState('profile');
  const [showPasswordModal, setShowPasswordModal] = useState(false);

  const handleChange = (section, key, value) => {
    setSettings(prev => ({
      ...prev,
      [section]: {
        ...prev[section],
        [key]: value
      }
    }));
  };

  return (
    <div className="section-container">
      <h2 className="section-title flex items-center gap-2"><Settings size={28} /> Settings</h2>
      <div style={{ height: '2rem' }}></div>
      <div className="card mb-6">
        <div className="flex gap-2 flex-wrap">
          {TABS.map(tab => (
            <button
              key={tab.id}
              className={`btn btn-secondary ${activeTab === tab.id ? 'btn-primary' : ''}`}
              style={{ minWidth: 120 }}
              onClick={() => setActiveTab(tab.id)}
            >
              <tab.icon size={18} className="mr-2" />
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {activeTab === 'profile' && (
        <div className="card fade-in">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-16 h-16 rounded-full bg-gray-200 flex items-center justify-center">
              <User size={32} className="text-gray-400" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-gradient">{settings.profile.name}</h3>
              <p className="text-gray-400">{settings.profile.email}</p>
            </div>
          </div>
          <div className="form-group">
            <label className="form-label">Full Name</label>
            <input
              type="text"
              className="form-input"
              value={settings.profile.name}
              onChange={e => handleChange('profile', 'name', e.target.value)}
              placeholder="Enter your name"
            />
          </div>
          <div className="form-group">
            <label className="form-label">Email</label>
            <input
              type="email"
              className="form-input"
              value={settings.profile.email}
              onChange={e => handleChange('profile', 'email', e.target.value)}
              placeholder="Enter your email"
            />
          </div>
        </div>
      )}

      {activeTab === 'notifications' && (
        <div className="card fade-in">
          <h3 className="card-title mb-4">Notifications</h3>
          <div className="space-y-4">
            <label className="flex items-center justify-between">
              <span>Email notifications</span>
              <input
                type="checkbox"
                checked={settings.notifications.email}
                onChange={e => handleChange('notifications', 'email', e.target.checked)}
                className="toggle"
              />
            </label>
            <label className="flex items-center justify-between">
              <span>Auto-save changes</span>
              <input
                type="checkbox"
                checked={settings.notifications.autoSave}
                onChange={e => handleChange('notifications', 'autoSave', e.target.checked)}
                className="toggle"
              />
            </label>
          </div>
        </div>
      )}

      {activeTab === 'appearance' && (
        <div className="card fade-in">
          <h3 className="card-title mb-4">Appearance</h3>
          <label className="flex items-center justify-between mb-4">
            <span>Dark mode</span>
            <input
              type="checkbox"
              checked={settings.appearance.darkMode}
              onChange={e => handleChange('appearance', 'darkMode', e.target.checked)}
              className="toggle"
            />
          </label>
          <div>
            <label className="form-label">Language</label>
            <select
              value={settings.appearance.language}
              onChange={e => handleChange('appearance', 'language', e.target.value)}
              className="form-input"
            >
              <option value="en">English</option>
              <option value="hi">Hindi</option>
            </select>
          </div>
        </div>
      )}

      {activeTab === 'security' && (
        <div className="card fade-in">
          <h3 className="card-title mb-4">Security</h3>
          <div className="space-y-4">
            <button className="btn btn-secondary" onClick={() => setShowPasswordModal(true)}>
              Change Password
            </button>
            <label className="flex items-center justify-between">
              <span>Enable Two-Factor Authentication</span>
              <input
                type="checkbox"
                checked={settings.security.twoFactor}
                onChange={e => handleChange('security', 'twoFactor', e.target.checked)}
                className="toggle"
              />
            </label>
          </div>
        </div>
      )}

      {showPasswordModal && (
        <div className="modal-overlay">
          <div className="modal">
            <div className="modal-header">
              <h3>Change Password</h3>
              <button className="modal-close" onClick={() => setShowPasswordModal(false)}>×</button>
            </div>
            <form className="modal-form">
              <div className="form-group">
                <label className="form-label">New Password</label>
                <input type="password" className="form-input" placeholder="Enter new password"  required/>
              </div>
              <div className="modal-actions">
                <button type="button" className="btn btn-secondary" onClick={() => setShowPasswordModal(false)}>
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary">
                  Save
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default SettingsSection;
