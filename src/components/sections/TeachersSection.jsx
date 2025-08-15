import React, { useState } from 'react';
import { Plus, Edit, Trash2, Search, User, Mail, BookOpen, Award } from 'lucide-react';

const TeachersSection = ({ teachers, onAdd, onUpdate, onDelete }) => {
  const [showModal, setShowModal] = useState(false);
  const [editingTeacher, setEditingTeacher] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    phone: '',
    avatar: '👨‍🏫',
    gender: 'Male'
  });

  const subjects = ['Mathematics', 'Science', 'English', 'History', 'Physics', 'Chemistry', 'Biology', 'Computer Science', 'Art', 'Music'];
  const avatars = ['👨‍🏫', '👩‍🏫'];
  const getGenderFromAvatar = (avatar) => {
    if (avatar === '👨‍🏫') return 'Male';
    if (avatar === '👩‍🏫') return 'Female';
    return '';
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingTeacher) {
      onUpdate(editingTeacher.id, formData);
    } else {
      onAdd(formData);
    }
    resetForm();
  };

  const resetForm = () => {
    setFormData({
      name: '',
      email: '',
      subject: '',
      phone: '',
      avatar: '👨‍🏫',
      gender: 'Male'
    });
    setEditingTeacher(null);
    setShowModal(false);
  };

  const handleEdit = (teacher) => {
    setEditingTeacher(teacher);
    setFormData({
      name: teacher.name,
      email: teacher.email,
      subject: teacher.subject,
      phone: teacher.phone,
      avatar: teacher.avatar,
      gender: teacher.gender || getGenderFromAvatar(teacher.avatar)
    });
    setShowModal(true);
  };

  const filteredTeachers = teachers.filter(teacher =>
    teacher.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    teacher.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    teacher.subject.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="section-container">
      <div className="section-header">
        <h2 className="section-title">Teacher Management</h2>
        <div className="section-actions">
          <div className="search-container">
            <Search size={20} className="search-icon" />
            <input
              type="text"
              placeholder="Search teachers..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input"
            />
          </div>
          <button
            className="btn btn-primary"
            onClick={() => setShowModal(true)}
          >
            <Plus size={16} />
            Add Teacher
          </button>
        </div>
      </div>

      <div className="table-container">
        <table className="table">
          <thead>
            <tr>
              <th>Avatar</th>
              <th>Name</th>
              <th>Email</th>
              <th>Subject</th>
              <th>Phone</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredTeachers.map((teacher) => (
              <tr key={teacher.id}>
                <td>
                  <span className="text-2xl">{teacher.avatar}</span>
                </td>
                <td>
                  <div className="flex items-center">
                    <User size={16} className="mr-2 text-gray-400" />
                    {teacher.name}
                  </div>
                </td>
                <td>
                  <div className="flex items-center">
                    <Mail size={16} className="mr-2 text-gray-400" />
                    {teacher.email}
                  </div>
                </td>
                <td>
                  <div className="flex items-center">
                    <Award size={16} className="mr-2 text-gray-400" />
                    {teacher.subject}
                  </div>
                </td>
                <td>
                  <div className="flex items-center">
                    <span className="text-sm">{teacher.phone}</span>
                  </div>
                </td>
                <td>
                  <div className="action-buttons">
                    <button
                      className="btn-icon edit"
                      onClick={() => handleEdit(teacher)}
                      title="Edit"
                    >
                      <Edit size={16} />
                    </button>
                    <button
                      className="btn-icon delete"
                      onClick={() => onDelete(teacher.id)}
                      title="Delete"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {filteredTeachers.length === 0 && (
        <div className="empty-state">
          <User size={48} className="text-gray-400 mb-4" />
          <h3>No teachers found</h3>
          <p>{searchTerm ? 'Try adjusting your search' : 'Add your first teacher to get started'}</p>
        </div>
      )}

      {showModal && (
        <div className="modal-overlay">
          <div className="modal">
            <div className="modal-header">
              <h3>{editingTeacher ? 'Edit Teacher' : 'Add New Teacher'}</h3>
              <button className="modal-close" onClick={resetForm}>×</button>
            </div>
            
            <form onSubmit={handleSubmit} className="modal-form">
              <div className="form-group">
                <label className="form-label">Full Name</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  className="form-input"
                  placeholder="Enter full name"
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Email</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  className="form-input"
                  placeholder="Enter email address"
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Subject</label>
                <select
                  name="subject"
                  value={formData.subject}
                  onChange={(e) => setFormData({...formData, subject: e.target.value})}
                  className="form-input"
                  required
                >
                  <option value="">Select subject</option>
                  {subjects.map(subject => (
                    <option key={subject} value={subject}>{subject}</option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">Phone</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={(e) => setFormData({...formData, phone: e.target.value})}
                  className="form-input"
                  placeholder="Enter phone number"
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Avatar</label>
                <div className="avatar-selector">
                  {avatars.map((avatar) => (
                    <button
                      key={avatar}
                      type="button"
                      className={`avatar-option ${formData.avatar === avatar ? 'selected' : ''}`}
                      onClick={() => setFormData({
                        ...formData,
                        avatar,
                        gender: getGenderFromAvatar(avatar)
                      })}
                    >
                      <span className="text-2xl">{avatar}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Gender</label>
                <input
                  type="text"
                  name="gender"
                  value={formData.gender}
                  className="form-input"
                  style={{ width: '120px', fontSize: '0.95rem', textAlign: 'center' }}
                  readOnly
                />
              </div>

              <div className="modal-actions" style={{ display: 'flex', justifyContent: 'center', gap: '1rem', marginTop: '1rem' }}>
                <button type="button" className="btn btn-secondary" style={{ minWidth: '100px', fontSize: '1rem', padding: '0.5rem 1.5rem' }} onClick={resetForm}>
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary" style={{ minWidth: '100px', fontSize: '1rem', padding: '0.5rem 1.5rem' }}>
                  {editingTeacher ? 'Update' : 'Add'} Teacher
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default TeachersSection;
