import React from 'react';
import { 
  Home, 
  Users, 
  BookOpen, 
  Calendar, 
  FileText, 
  Settings,
  BarChart3,
  MessageSquare,
  School
} from 'lucide-react';

const Sidebar = ({ currentPage, setCurrentPage }) => {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: Home, color: 'text-indigo-500' },
    { id: 'students', label: 'Students', icon: Users, color: 'text-blue-500' },
    { id: 'teachers', label: 'Teachers', icon: Users, color: 'text-green-500' },
    { id: 'courses', label: 'Courses', icon: BookOpen, color: 'text-purple-500' },
    { id: 'schedule', label: 'Schedule', icon: Calendar, color: 'text-orange-500' },
    { id: 'grades', label: 'Grades', icon: FileText, color: 'text-red-500' },
    { id: 'messages', label: 'Messages', icon: MessageSquare, color: 'text-pink-500' },
    { id: 'reports', label: 'Reports', icon: BarChart3, color: 'text-teal-500' },
    { id: 'settings', label: 'Settings', icon: Settings, color: 'text-gray-500' },
  ];

  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <div className="sidebar-brand">
          <School style={{ marginLeft: '60px' }} size={24} className="text-indigo-500" />
          <span style={{ marginLeft: '12px' }} >JIS School</span>
        </div>
      </div>
      <div style={{ height: '1.5rem' }}></div>
      <nav>
        <ul className="sidebar-menu">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentPage === item.id;
            return (
              <li key={item.id}>
                <button
                  className={`sidebar-menu-item ${isActive ? 'active' : ''}`}
                  onClick={() => setCurrentPage(item.id)}
                >
                  <Icon size={20} className={item.color} />
                  <span>{item.label}</span>
                  {isActive && <div className="active-indicator"></div>}
                </button>
              </li>
            );
          })}
        </ul>
      </nav>
    </aside>
  );
};

export default Sidebar;
