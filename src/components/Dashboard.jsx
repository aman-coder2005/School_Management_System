import React, { useState, useEffect } from 'react';
import StudentsSection from './sections/StudentsSection';
import TeachersSection from './sections/TeachersSection';
import CoursesSection from './sections/CoursesSection';
import ScheduleSection from './sections/ScheduleSection';
import GradesSection from './sections/GradesSection';
import ReportsSection from './sections/ReportsSection';
import MessagesSection from './sections/MessagesSection';
import SettingsSection from './sections/SettingsSection';

const Dashboard = ({ currentPage }) => {
  const [data, setData] = useState({
    students: [],
    teachers: [],
    courses: [],
    schedule: [],
    grades: [],
    messages: []
  });

  // Load initial data
  useEffect(() => {
    // Simulate loading data from API
    const initialData = {
  students: [
    { id: 1, name: 'Aarav Sharma', email: 'aarav.sharma@school.edu.in', grade: '10th', phone: '+91-98765-43210', avatar: '👨‍🎓' },
    { id: 2, name: 'Diya Patel', email: 'diya.patel@school.edu.in', grade: '11th', phone: '+91-98765-43211', avatar: '👩‍🎓' },
    { id: 3, name: 'Vihaan Gupta', email: 'vihaan.gupta@school.edu.in', grade: '9th', phone: '+91-98765-43212', avatar: '👨‍🎓' },
    { id: 4, name: 'Ananya Singh', email: 'ananya.singh@school.edu.in', grade: '12th', phone: '+91-98765-43213', avatar: '👩‍🎓' },
    { id: 5, name: 'Arjun Kumar', email: 'arjun.kumar@school.edu.in', grade: '10th', phone: '+91-98765-43214', avatar: '👨‍🎓' },
    { id: 6, name: 'Saanvi Reddy', email: 'saanvi.reddy@school.edu.in', grade: '11th', phone: '+91-98765-43215', avatar: '👩‍🎓' }
  ],
  teachers: [
    { id: 1, name: 'Dr. Priya Sharma', email: 'priya.sharma@school.edu.in', subject: 'Mathematics', phone: '+91-98765-43220', avatar: '👩‍🏫' },
    { id: 2, name: 'Prof. Rajesh Kumar', email: 'rajesh.kumar@school.edu.in', subject: 'Physics', phone: '+91-98765-43221', avatar: '👨‍🏫' },
    { id: 3, name: 'Ms. Anita Verma', email: 'anita.verma@school.edu.in', subject: 'English Literature', phone: '+91-98765-43222', avatar: '👩‍🏫' },
    { id: 4, name: 'Dr. Suresh Patel', email: 'suresh.patel@school.edu.in', subject: 'Chemistry', phone: '+91-98765-43223', avatar: '👨‍🏫' },
    { id: 5, name: 'Ms. Kavita Joshi', email: 'kavita.joshi@school.edu.in', subject: 'Computer Science', phone: '+91-98765-43224', avatar: '👩‍🏫' }
  ],
  courses: [
    { id: 1, name: 'Advanced Mathematics (CBSE)', code: 'MATH101', teacher: 'Dr. Priya Sharma', credits: 4, schedule: 'Mon-Wed-Fri 9:00-10:30' },
    { id: 2, name: 'Physics Practical (CBSE)', code: 'PHY201', teacher: 'Prof. Rajesh Kumar', credits: 3, schedule: 'Tue-Thu 2:00-4:00' },
    { id: 3, name: 'Hindi Literature (CBSE)', code: 'HIN301', teacher: 'Ms. Anita Verma', credits: 3, schedule: 'Mon-Wed 1:00-2:30' },
    { id: 4, name: 'Chemistry Lab (CBSE)', code: 'CHEM201', teacher: 'Dr. Suresh Patel', credits: 3, schedule: 'Tue-Thu 11:00-1:00' },
    { id: 5, name: 'Computer Science (CBSE)', code: 'CS101', teacher: 'Ms. Kavita Joshi', credits: 4, schedule: 'Mon-Wed-Fri 2:00-3:30' }
  ],
  schedule: [
    { id: 1, course: 'Advanced Mathematics (CBSE)', day: 'Monday', time: '9:00-10:30', room: 'A-101', teacher: 'Dr. Priya Sharma' },
    { id: 2, course: 'Physics Practical (CBSE)', day: 'Tuesday', time: '2:00-4:00', room: 'Lab-A', teacher: 'Prof. Rajesh Kumar' },
    { id: 3, course: 'Hindi Literature (CBSE)', day: 'Wednesday', time: '1:00-2:30', room: 'B-205', teacher: 'Ms. Anita Verma' },
    { id: 4, course: 'Chemistry Lab (CBSE)', day: 'Thursday', time: '11:00-1:00', room: 'Lab-B', teacher: 'Dr. Suresh Patel' },
    { id: 5, course: 'Computer Science (CBSE)', day: 'Friday', time: '2:00-3:30', room: 'CS-Lab', teacher: 'Ms. Kavita Joshi' }
  ],
  grades: [
    { id: 1, student: 'Aarav Sharma', course: 'Advanced Mathematics (CBSE)', grade: 'A1', percentage: 95 },
    { id: 2, student: 'Diya Patel', course: 'Physics Practical (CBSE)', grade: 'A2', percentage: 90 },
    { id: 3, student: 'Vihaan Gupta', course: 'Hindi Literature (CBSE)', grade: 'B1', percentage: 85 },
    { id: 4, student: 'Ananya Singh', course: 'Chemistry Lab (CBSE)', grade: 'A1', percentage: 92 },
    { id: 5, student: 'Arjun Kumar', course: 'Computer Science (CBSE)', grade: 'A2', percentage: 88 }
  ],
  messages: [
    { id: 1, from: 'Dr. Priya Sharma', subject: 'Math Assignment Due', message: 'Reminder: Mathematics assignment due tomorrow. Please submit on time.', time: '2 hours ago', unread: true },
    { id: 2, from: 'Principal Office', subject: 'Annual Day Function', message: 'Annual Day function scheduled for next month. All students are requested to participate.', time: '1 day ago', unread: false },
    { id: 3, from: 'Admin Office', subject: 'Fee Payment Reminder', message: 'Quarterly fee payment due by 15th of this month. Please pay on time to avoid late fees.', time: '3 days ago', unread: true }
  ]
    };

    
    setData(initialData);
  }, []);

  const handleAdd = (section, item) => {
    setData(prev => ({
      ...prev,
      [section]: [...prev[section], { ...item, id: Date.now() }]
    }));
  };

  const handleUpdate = (section, id, updatedItem) => {
    setData(prev => ({
      ...prev,
      [section]: prev[section].map(item => 
        item.id === id ? { ...item, ...updatedItem } : item
      )
    }));
  };

  const handleDelete = (section, id) => {
    setData(prev => ({
      ...prev,
      [section]: prev[section].filter(item => item.id !== id)
    }));
  };

  const renderSection = () => {
    switch (currentPage) {
      case 'dashboard':
        return (
          <div className="dashboard-overview">
            <header className="mb-8" style={{ textAlign: 'center' }}>
              <h1 className="text-3xl font-bold mb-2">School Management Dashboard</h1>
            </header>
            <div style={{ paddingTop: '2rem' }}></div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              <div className="card">
                <h3 className="text-lg font-semibold mb-2">Total Students</h3>
                <p className="text-3xl font-bold text-indigo-400">{data.students.length}</p>
              </div>
              <div className="card">
                <h3 className="text-lg font-semibold mb-2">Total Teachers</h3>
                <p className="text-3xl font-bold text-purple-400">{data.teachers.length}</p>
              </div>
              <div className="card">
                <h3 className="text-lg font-semibold mb-2">Total Courses</h3>
                <p className="text-3xl font-bold text-cyan-400">{data.courses.length}</p>
              </div>
              <div className="card">
                <h3 className="text-lg font-semibold mb-2">Unread Messages</h3>
                <p className="text-3xl font-bold text-green-400">{data.messages.filter(m => m.unread).length}</p>
              </div>
            </div>

            <div style={{ marginTop: '2.0rem' }}></div>

            <div className="card">
              <h3 className="card-title mb-4">Recent Messages</h3>
              <ul className="space-y-3">
                {data.messages.slice(0, 3).map(msg => (
                  <li key={msg.id} className={`p-3 rounded-lg ${msg.unread ? 'bg-blue-500/10' : 'bg-gray-200/10'}`}>
                    <div className="flex items-center justify-between">
                      <span className="font-semibold">{msg.subject}</span>
                      <span className="text-xs text-gray-400">{msg.time}</span>
                    </div>
                    <p className="text-sm text-gray-300 mt-1">{msg.message}</p>
                    <div className="text-xs text-gray-400 mt-1">From: {msg.from}</div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        );
      
      case 'students':
        return <StudentsSection 
          students={data.students} 
          onAdd={(student) => handleAdd('students', student)}
          onUpdate={(id, student) => handleUpdate('students', id, student)}
          onDelete={(id) => handleDelete('students', id)}
        />;
      
      case 'teachers':
        return <TeachersSection 
          teachers={data.teachers}
          onAdd={(teacher) => handleAdd('teachers', teacher)}
          onUpdate={(id, teacher) => handleUpdate('teachers', id, teacher)}
          onDelete={(id) => handleDelete('teachers', id)}
        />;
      
      case 'courses':
        return <CoursesSection 
          courses={data.courses}
          teachers={data.teachers}
          onAdd={(course) => handleAdd('courses', course)}
          onUpdate={(id, course) => handleUpdate('courses', id, course)}
          onDelete={(id) => handleDelete('courses', id)}
        />;
      
      case 'schedule':
        return <ScheduleSection 
          schedule={data.schedule}
          courses={data.courses}
          onAdd={(item) => handleAdd('schedule', item)}
          onUpdate={(id, item) => handleUpdate('schedule', id, item)}
          onDelete={(id) => handleDelete('schedule', id)}
        />;
      
      case 'grades':
        return <GradesSection 
          grades={data.grades}
          students={data.students}
          courses={data.courses}
          onAdd={(grade) => handleAdd('grades', grade)}
          onUpdate={(id, grade) => handleUpdate('grades', id, grade)}
          onDelete={(id) => handleDelete('grades', id)}
        />;
      
      case 'messages':
        return <MessagesSection 
          messages={data.messages}
          onAdd={(message) => handleAdd('messages', message)}
          onUpdate={(id, message) => handleUpdate('messages', id, message)}
          onDelete={(id) => handleDelete('messages', id)}
        />;
      
      case 'reports':
        return <ReportsSection />;
      
      case 'settings':
        return <SettingsSection />;
      
      default:
        return <div>Page not found</div>;
    }
  };

  return (
    <div className="dashboard">
      {renderSection()}
    </div>
  );
};

export default Dashboard;
