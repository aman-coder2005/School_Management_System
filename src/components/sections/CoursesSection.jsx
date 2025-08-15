import React, { useState } from 'react';
import { Plus, Edit, Trash2, Search, BookOpen, Clock, User } from 'lucide-react';

const CoursesSection = ({ courses, teachers, onAdd, onUpdate, onDelete }) => {
  const [showModal, setShowModal] = useState(false);
  const [editingCourse, setEditingCourse] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    code: '',
    teacher: '',
    credits: 3,
    schedule: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingCourse) {
      onUpdate(editingCourse.id, formData);
    } else {
      onAdd(formData);
    }
    resetForm();
  };

  const resetForm = () => {
    setFormData({
      name: '',
      code: '',
      teacher: '',
      credits: 3,
      schedule: ''
    });
    setEditingCourse(null);
    setShowModal(false);
  };

  const handleEdit = (course) => {
    setEditingCourse(course);
    setFormData(course);
    setShowModal(true);
  };

  const filteredCourses = courses.filter(course =>
    course.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    course.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
    course.teacher.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="section-container">
      <div className="section-header">
        <h2 className="section-title">Course Management</h2>
        <div className="section-actions">
          <div className="search-container">
            <Search size={20} className="search-icon" />
            <input
              type="text"
              placeholder="Search courses..."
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
            Add Course
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredCourses.map((course) => (
          <div key={course.id} className="card">
            <div className="card-header">
              <h3 className="card-title">{course.name}</h3>
              <div className="action-buttons">
                <button
                  className="btn-icon edit"
                  onClick={() => handleEdit(course)}
                  title="Edit"
                >
                  <Edit size={16} />
                </button>
                <button
                  className="btn-icon delete"
                  onClick={() => onDelete(course.id)}
                  title="Delete"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
            <div className="space-y-2">
              <p className="text-sm text-gray-400">
                <BookOpen size={14} className="inline mr-2" />
                Code: {course.code}
              </p>
              <p className="text-sm text-gray-400">
                <User size={14} className="inline mr-2" />
                Teacher: {course.teacher}
              </p>
              <p className="text-sm text-gray-400">
                <Clock size={14} className="inline mr-2" />
                Credits: {course.credits}
              </p>
              <p className="text-sm text-gray-400">
                Schedule: {course.schedule}
              </p>
            </div>
          </div>
        ))}
      </div>

      {filteredCourses.length === 0 && (
        <div className="empty-state">
          <BookOpen size={48} className="text-gray-400 mb-4" />
          <h3>No courses found</h3>
          <p>{searchTerm ? 'Try adjusting your search' : 'Add your first course to get started'}</p>
        </div>
      )}

      {showModal && (
        <div className="modal-overlay">
          <div className="modal">
            <div className="modal-header">
              <h3>{editingCourse ? 'Edit Course' : 'Add New Course'}</h3>
              <button className="modal-close" onClick={resetForm}>×</button>
            </div>
            
            <form onSubmit={handleSubmit} className="modal-form">
              <div className="form-group">
                <label className="form-label">Course Name</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  className="form-input"
                  placeholder="Enter course name"
                  required
                />
              </div>
              
              <div className="form-group">
                <label className="form-label">Course Code</label>
                <input
                  type="text"
                  name="code"
                  value={formData.code}
                  onChange={(e) => setFormData({...formData, code: e.target.value})}
                  className="form-input"
                  placeholder="e.g., MATH101"
                  required
                />
              </div>
              
              <div className="form-group">
                <label className="form-label">Teacher</label>
                <select
                  name="teacher"
                  value={formData.teacher}
                  onChange={(e) => setFormData({...formData, teacher: e.target.value})}
                  className="form-input"
                  required
                >
                  <option value="">Select teacher</option>
                  {teachers.map(teacher => (
                    <option key={teacher.id} value={teacher.name}>{teacher.name}</option>
                  ))}
                </select>
              </div>
              
              <div className="form-group">
                <label className="form-label">Credits</label>
                <input
                  type="number"
                  name="credits"
                  value={formData.credits}
                  onChange={(e) => setFormData({...formData, credits: parseInt(e.target.value)})}
                  className="form-input"
                  min="1"
                  max="5"
                  required
                />
              </div>
              
              <div className="form-group">
                <label className="form-label">Schedule</label>
                <input
                  type="text"
                  name="schedule"
                  value={formData.schedule}
                  onChange={(e) => setFormData({...formData, schedule: e.target.value})}
                  className="form-input"
                  placeholder="e.g., Mon-Wed-Fri 9:00-10:30"
                  required
                />
              </div>
              
              <div className="modal-actions">
                <button type="button" className="btn btn-secondary" onClick={resetForm}>
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary">
                  {editingCourse ? 'Update' : 'Add'} Course
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default CoursesSection;
