import React, { useState, useRef, useEffect } from 'react';
import { Plus, Send, MessageSquare, User, Clock, Mail, X, CheckCircle, ChevronRight, Edit3, Trash2, Eye } from 'lucide-react';

const MessagesSection = ({ messages, onAdd, onUpdate, onDelete }) => {
  const [showModal, setShowModal] = useState(false);
  const [showViewModal, setShowViewModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [selectedMessage, setSelectedMessage] = useState(null);
  const [formData, setFormData] = useState({
    from: 'Admin',
    subject: '',
    message: '',
    time: new Date().toLocaleString()
  });
  const [editFormData, setEditFormData] = useState({
    from: '',
    subject: '',
    message: '',
    time: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    onAdd(formData);
    setFormData({
      from: 'Admin',
      subject: '',
      message: '',
      time: new Date().toLocaleString()
    });
    setShowModal(false);
  };

  const formatTime = (timeString) => {
    const date = new Date(timeString);
    const now = new Date();
    const diffMs = now - date;
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 1) return 'Just now';
    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffHours < 24) return `${diffHours}h ago`;
    if (diffDays < 7) return `${diffDays}d ago`;
    return date.toLocaleDateString();
  };

  const getInitials = (name) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase();
  };

  const getAvatarColor = (name) => {
    const colors = [
      'bg-blue-500', 'bg-green-500', 'bg-purple-500', 'bg-pink-500',
      'bg-indigo-500', 'bg-red-500', 'bg-yellow-500', 'bg-cyan-500'
    ];
    const index = name.charCodeAt(0) % colors.length;
    return colors[index];
  };

  return (
    <div className="section-container">
      <div className="section-header">
        <div>
          <h2 className="section-title">Messages</h2>
          <p className="text-sm text-gray-500 mt-1">
            {messages.length} message{messages.length !== 1 ? 's' : ''}
          </p>
        </div>
        <button
          className="btn btn-primary flex items-center gap-2"
          onClick={() => setShowModal(true)}
        >
          <Plus size={18} />
          Compose
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Messages List */}
        <div className="lg:col-span-2 space-y-4">
          {messages.length === 0 ? (
            <div className="card text-center py-12">
              <MessageSquare className="w-16 h-16 mx-auto text-gray-400 mb-4" />
              <h3 className="text-lg font-medium text-gray-600 mb-2">No messages yet</h3>
              <p className="text-sm text-gray-400">Start a conversation by sending your first message</p>
            </div>
          ) : (
            messages.map((message) => (
              <div 
                key={message.id} 
                className={`card hover:shadow-lg transition-all duration-200 cursor-pointer ${
                  message.unread ? 'border-l-4 border-l-blue-500 bg-blue-50' : ''
                }`}
              >
                <div className="flex items-start gap-4 p-4">
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center text-white font-semibold ${getAvatarColor(message.from)}`}>
                    {getInitials(message.from)}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-start justify-between">
                      <div>
                        <h4 className="font-semibold text-gray-900">{message.from}</h4>
                        <p className="text-sm font-medium text-gray-700">{message.subject}</p>
                      </div>
                      <span className="text-xs text-gray-500">
                        {formatTime(message.time)}
                      </span>
                    </div>
                    <p className="text-sm text-gray-600 mt-2 line-clamp-2">{message.message}</p>
                    {message.unread && (
                      <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800 mt-2">
                        New
                      </span>
                    )}
                  </div>
                  <ChevronRight className="w-5 h-5 text-gray-400 self-center" />
                </div>
              </div>
            ))
          )}
        </div>

        {/* Quick Stats */}
        <div className="lg:col-span-1">
          <div className="card">
            <h3 className="text-lg font-semibold mb-4">Message Stats</h3>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Total Messages</span>
                <span className="font-semibold">{messages.length}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Unread</span>
                <span className="font-semibold text-blue-600">{messages.filter(m => m.unread).length}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Enhanced Modal */}
      {showModal && (
        <div className="modal-overlay">
          <div className="modal max-w-lg">
            <div className="modal-header">
              <div>
                <h3 className="text-lg font-semibold">Compose New Message</h3>
                <p className="text-sm text-gray-500 mt-1">Send a message to students, teachers, or staff</p>
              </div>
              <button 
                className="modal-close hover:bg-gray-100 rounded-full p-1"
                onClick={() => setShowModal(false)}
              >
                <X size={20} />
              </button>
            </div>
            <form onSubmit={handleSubmit} className="modal-form">
              <div className="form-group">
                <label className="form-label">From</label>
                <input
                  type="text"
                  value={formData.from}
                  onChange={(e) => setFormData({...formData, from: e.target.value})}
                  className="form-input"
                  required
                />
              </div>
              <div className="form-group">
                <label className="form-label">Subject</label>
                <input
                  type="text"
                  value={formData.subject}
                  onChange={(e) => setFormData({...formData, subject: e.target.value})}
                  className="form-input"
                  placeholder="Enter message subject"
                  required
                />
              </div>
              <div className="form-group">
                <label className="form-label">Message</label>
                <textarea
                  value={formData.message}
                  onChange={(e) => setFormData({...formData, message: e.target.value})}
                  className="form-input"
                  rows="6"
                  placeholder="Type your message here..."
                  required
                />
              </div>
              <div className="modal-actions">
                <button 
                  type="button" 
                  className="btn btn-secondary"
                  onClick={() => setShowModal(false)}
                >
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary flex items-center gap-2">
                  <Send size={16} />
                  Send Message
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default MessagesSection;
