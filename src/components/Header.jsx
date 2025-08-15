import React from 'react';
import { LogOut, Bell, User } from 'lucide-react';

const Header = ({ onLogout }) => {
  return (
    <header className="header">
      <div className="header-left">
        <h1>JIS School Management System</h1>
        <span className="header-subtitle">Empowering Education Excellence</span>
      </div>
      <div className="header-right">
        <button className="logout-btn" onClick={onLogout}>
          <LogOut size={16} />
          Logout
        </button>
      </div>
    </header>
  );
};

export default Header;
