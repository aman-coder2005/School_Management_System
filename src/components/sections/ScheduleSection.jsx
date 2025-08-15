import React, { useState } from 'react';
import { Plus, Edit, Trash2, Search, Calendar, Clock, MapPin } from 'lucide-react';

const ScheduleSection = ({ schedule, courses, onAdd, onUpdate, onDelete }) => {
  const [showModal, setShowModal] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [formData, setFormData] = useState({
    course: '',
    day: '',
    time: '',
    room: '',
    teacher: ''
  });

  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];
  
  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingItem) {
      onUpdate(editingItem.id, formData);
    } else {
      onAdd(formData);
    }
    resetForm();
  };

  const resetForm = () => {
    setFormData({
      course: '',
      day: '',
      time: '',
      room: '',
      teacher: ''
    });
    setEditingItem(null);
    setShowModal(false);
  };

  const handleEdit = (item) => {
    setEditingItem(item);
    setFormData(item);
    setShowModal(true);
  };

  const filteredSchedule = schedule.filter(item =>
    item.course.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.day.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.room.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="section-container">
      <div className="section-header">
        <h2 className="section-title">Class Schedule</h2>
        <div className="section-actions">
          <div className="search-container">
            <Search size={20} className="search-icon" />
            <input
              type="text"
              placeholder="Search schedule..."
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
            Add Schedule
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredSchedule.map((item) => (
          <div key={item.id} className="card">
            <div className="card-header">
              <h3 className="card-title">{item.course}</h3>
              <div className="action-buttons">
                <button
                  className="btn-icon edit"
                  onClick={() => handleEdit(item)}
                  title="Edit"
                >
                  <Edit size={16} />
                </button>
                <button
                  className="btn-icon delete"
                  onClick={() => onDelete(item.id)}
                  title="Delete"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
            <div className="space-y-2">
              <p className="text-sm text-gray-400">
                <Calendar size={14} className="inline mr-2" />
                {item.day}
              </p>
              <p className="text-sm text-gray-400">
                <Clock size={14} className="inline mr-2" />
                {item.time}
              </p>
              <p className="text-sm text-gray-400">
                <MapPin size={14} className="inline mr-2" />
                Room: {item.room}
              </p>
            </div>
          </div>
        ))}
      </div>

      {filteredSchedule.length === 0 && (
        <div className="empty-state">
          <Calendar size={48} className="text-gray-400 mb-4" />
          <h3>No schedule items found</h3>
          <p>{searchTerm ? 'Try adjusting your search' : 'Add your first schedule item'}</p>
        </div>
      )}

      {showModal && (
        <div className="modal-overlay">
          <div className="modal">
            <div className="modal-header">
              <h3>{editingItem ? 'Edit Schedule' : 'Add New Schedule'}</h3>
              <button className="modal-close" onClick={resetForm}>×</button>
            </div>
            
            <form onSubmit={handleSubmit} className="modal-form">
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
                <label className="form-label">Day</label>
                <select
                  name="day"
                  value={formData.day}
                  onChange={(e) => setFormData({...formData, day: e.target.value})}
                  className="form-input"
                  required
                >
                  <option value="">Select day</option>
                  {days.map(day => (
                    <option key={day} value={day}>{day}</option>
                  ))}
                </select>
              </div>
              
              <div className="form-group">
                <label className="form-label">Time</label>
                <input
                  type="text"
                  name="time"
                  value={formData.time}
                  onChange={(e) => setFormData({...formData, time: e.target.value})}
                  className="form-input"
                  placeholder="e.g., 9:00-10:30"
                  required
                />
              </div>
              
              <div className="form-group">
                <label className="form-label">Room</label>
                <input
                  type="text"
                  name="room"
                  value={formData.room}
                  onChange={(e) => setFormData({...formData, room: e.target.value})}
                  className="form-input"
                  placeholder="e.g., A101"
                  required
                />
              </div>
              
              <div className="modal-actions">
                <button type="button" className="btn btn-secondary" onClick={resetForm}>
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary">
                  {editingItem ? 'Update' : 'Add'} Schedule
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default ScheduleSection;
