import React, { useState } from 'react';
import { Plus, Edit, Trash2, Search, User, Mail, Phone, BookOpen } from 'lucide-react';

const StudentsSection = ({ students, onAdd, onUpdate, onDelete }) => {
  const [showModal, setShowModal] = useState(false);
  const [editingStudent, setEditingStudent] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    grade: '',
    phone: '',
    avatar: '👩‍🎓',
    gender: 'Female'
  });

  const grades = ['9th', '10th', '11th', '12th'];
  const avatars = ['👨‍🎓', '👩‍🎓'];
  // Helper to get gender from avatar
  const getGenderFromAvatar = (avatar) => {
    if (avatar === '👨‍🎓') return 'Male';
    if (avatar === '👩‍🎓') return 'Female';
    return '';
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingStudent) {
      onUpdate(editingStudent.id, formData);
    } else {
      onAdd(formData);
    }
    resetForm();
  };

  const resetForm = () => {
    setFormData({
      name: '',
      email: '',
      grade: '',
      phone: '',
      avatar: '👩‍🎓',
      gender: 'Female'
    });
    setEditingStudent(null);
    setShowModal(false);
  };

  const handleEdit = (student) => {
    setEditingStudent(student);
    setFormData({
      name: student.name,
      email: student.email,
      grade: student.grade,
      phone: student.phone,
      avatar: student.avatar,
      gender: student.gender || getGenderFromAvatar(student.avatar)
    });
    setShowModal(true);
  };

  const filteredStudents = students.filter(student =>
    student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    student.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    student.grade.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="section-container">
      <div className="section-header">
        <h2 className="section-title">Student Management</h2>
        <div className="section-actions">
          <div className="search-container">
            <Search size={20} className="search-icon" />
            <input
              type="text"
              placeholder="Search students..."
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
            Add Student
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
              <th>Grade</th>
              <th>Phone</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredStudents.map((student) => (
              <tr key={student.id}>
                <td>
                  <span className="text-2xl">{student.avatar}</span>
                </td>
                <td>
                  <div className="flex items-center">
                    <User size={16} className="mr-2 text-gray-400" />
                    {student.name}
                  </div>
                </td>
                <td>
                  <div className="flex items-center">
                    <Mail size={16} className="mr-2 text-gray-400" />
                    {student.email}
                  </div>
                </td>
                <td>
                  <div className="flex items-center">
                    <BookOpen size={16} className="mr-2 text-gray-400" />
                    {student.grade}
                  </div>
                </td>
                <td>
                  <div className="flex items-center">
                    <Phone size={16} className="mr-2 text-gray-400" />
                    {student.phone}
                  </div>
                </td>
                <td>
                  <div className="action-buttons">
                    <button
                      className="btn-icon edit"
                      onClick={() => handleEdit(student)}
                      title="Edit"
                    >
                      <Edit size={16} />
                    </button>
                    <button
                      className="btn-icon delete"
                      onClick={() => onDelete(student.id)}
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

      {filteredStudents.length === 0 && (
        <div className="empty-state">
          <User size={48} className="text-gray-400 mb-4" />
          <h3>No students found</h3>
          <p>{searchTerm ? 'Try adjusting your search' : 'Add your first student to get started'}</p>
        </div>
      )}

      {showModal && (
        <div className="modal-overlay">
          <div className="modal">
            <div className="modal-header">
              <h3>{editingStudent ? 'Edit Student' : 'Add New Student'}</h3>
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
                <label className="form-label">Grade</label>
                <select
                  name="grade"
                  value={formData.grade}
                  onChange={(e) => setFormData({...formData, grade: e.target.value})}
                  className="form-input"
                  required
                >
                  <option value="">Select grade</option>
                  {grades.map(grade => (
                    <option key={grade} value={grade}>{grade}</option>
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
                  {editingStudent ? 'Update' : 'Add'} Student
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default StudentsSection;
