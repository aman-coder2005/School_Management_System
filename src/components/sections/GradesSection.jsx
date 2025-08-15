import React, { useState } from 'react';
import { Plus, Edit, Trash2, Search, Award, User, BookOpen } from 'lucide-react';

const GradesSection = ({ grades, students, courses, onAdd, onUpdate, onDelete }) => {
  const [showModal, setShowModal] = useState(false);
  const [editingGrade, setEditingGrade] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [formData, setFormData] = useState({
    student: '',
    course: '',
    grade: '',
    percentage: ''
  });

  const gradeOptions = ['A+', 'A', 'B+', 'B','C+', 'C','D', 'F'];

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingGrade) {
      onUpdate(editingGrade.id, formData);
    } else {
      onAdd(formData);
    }
    resetForm();
  };

  const resetForm = () => {
    setFormData({
      student: '',
      course: '',
      grade: '',
      percentage: ''
    });
    setEditingGrade(null);
    setShowModal(false);
  };

  const handleEdit = (grade) => {
    setEditingGrade(grade);
    setFormData(grade);
    setShowModal(true);
  };

  const filteredGrades = grades.filter(grade =>
    grade.student.toLowerCase().includes(searchTerm.toLowerCase()) ||
    grade.course.toLowerCase().includes(searchTerm.toLowerCase()) ||
    grade.grade.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="section-container">
      <div className="section-header">
        <h2 className="section-title">Grades Management</h2>
        <div className="section-actions">
          <div className="search-container">
            <Search size={20} className="search-icon" />
            <input
              type="text"
              placeholder="Search grades..."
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
            Add Grade
          </button>
        </div>
      </div>

      <div className="table-container">
        <table className="table">
          <thead>
            <tr>
              <th>Student</th>
              <th>Course</th>
              <th>Grade</th>
              <th>Percentage</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredGrades.map((grade) => (
              <tr key={grade.id}>
                <td>
                  <div className="flex items-center">
                    <User size={16} className="mr-2 text-gray-400" />
                    {grade.student}
                  </div>
                </td>
                <td>
                  <div className="flex items-center">
                    <BookOpen size={16} className="mr-2 text-gray-400" />
                    {grade.course}
                  </div>
                </td>
                <td>
                  <div className="flex items-center">
                    <Award size={16} className="mr-2 text-gray-400" />
                    {grade.grade}
                  </div>
                </td>
                <td>{grade.percentage}%</td>
                <td>
                  <div className="action-buttons">
                    <button
                      className="btn-icon edit"
                      onClick={() => handleEdit(grade)}
                      title="Edit"
                    >
                      <Edit size={16} />
                    </button>
                    <button
                      className="btn-icon delete"
                      onClick={() => onDelete(grade.id)}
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

      {filteredGrades.length === 0 && (
        <div className="empty-state">
          <Award size={48} className="text-gray-400 mb-4" />
          <h3>No grades found</h3>
          <p>{searchTerm ? 'Try adjusting your search' : 'Add your first grade to get started'}</p>
        </div>
      )}

      {showModal && (
        <div className="modal-overlay">
          <div className="modal">
            <div className="modal-header">
              <h3>{editingGrade ? 'Edit Grade' : 'Add New Grade'}</h3>
              <button className="modal-close" onClick={resetForm}>×</button>
            </div>
            
            <form onSubmit={handleSubmit} className="modal-form">
              <div className="form-group">
                <label className="form-label">Student</label>
                <select
                  name="student"
                  value={formData.student}
                  onChange={(e) => setFormData({...formData, student: e.target.value})}
                  className="form-input"
                  required
                >
                  <option value="">Select student</option>
                  {students.map(student => (
                    <option key={student.id} value={student.name}>{student.name}</option>
                  ))}
                </select>
              </div>
              
              <div className="form-group">
                <label className="form-label">Course</label>
                <select
                  name="course"
                  value={formData.course}
                  onChange={(e) => setFormData({...formData, course: e.target.value})}
                  className="form-input"
                  required
                >
                  <option value="">Select course</option>
                  {courses.map(course => (
                    <option key={course.id} value={course.name}>{course.name}</option>
                  ))}
                </select>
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
                  {gradeOptions.map(grade => (
                    <option key={grade} value={grade}>{grade}</option>
                  ))}
                </select>
              </div>
              
              <div className="form-group">
                <label className="form-label">Percentage</label>
                <input
                  type="number"
                  name="percentage"
                  value={formData.percentage}
                  onChange={(e) => setFormData({...formData, percentage: e.target.value})}
                  className="form-input"
                  min="0"
                  max="100"
                  required
                />
              </div>
              
              <div className="modal-actions">
                <button type="button" className="btn btn-secondary" onClick={resetForm}>
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary">
                  {editingGrade ? 'Update' : 'Add'} Grade
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default GradesSection;
