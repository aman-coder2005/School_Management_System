import React from 'react';
import { BarChart3, TrendingUp, Users, BookOpen, Award, Calendar, Clock, TrendingDown } from 'lucide-react';

const ReportsSection = () => {
  const stats = [
    { title: 'Total Students', value: 156, icon: Users, color: 'text-blue-500', trend: '+12%', trendColor: 'text-green-500' },
    { title: 'Total Teachers', value: 23, icon: Users, color: 'text-purple-500', trend: '+3', trendColor: 'text-green-500' },
    { title: 'Active Courses', value: 45, icon: BookOpen, color: 'text-green-500', trend: '+5', trendColor: 'text-green-500' },
    { title: 'Average Grade', value: 'B+', icon: Award, color: 'text-yellow-500', trend: '+0.3', trendColor: 'text-green-500' }
  ];

  const chartData = [
    { month: 'Jan', students: 120, teachers: 18, revenue: 45000 },
    { month: 'Feb', students: 135, teachers: 20, revenue: 52000 },
    { month: 'Mar', students: 142, teachers: 21, revenue: 58000 },
    { month: 'Apr', students: 156, teachers: 23, revenue: 65000 }
  ];

  const recentActivity = [
    { type: 'enrollment', message: '12 new students enrolled', time: '2 hours ago', icon: Users, color: 'bg-green-500' },
    { type: 'course', message: '3 new courses added', time: '4 hours ago', icon: BookOpen, color: 'bg-blue-500' },
    { type: 'teacher', message: '2 teachers joined', time: '6 hours ago', icon: Users, color: 'bg-purple-500' },
    { type: 'grade', message: 'Average grade improved to B+', time: '1 day ago', icon: Award, color: 'bg-yellow-500' }
  ];

  return (
    <div className="section-container">
  <h2 className="section-title animated-gradient-text" style={{ color: 'white', WebkitTextFillColor: 'white', colorScheme: 'only', fontWeight: 'bold', textShadow: '0 1px 8px rgba(0,0,0,0.2)', background: 'none', textDecoration: 'none', textTransform: 'none', border: 'none', outline: 'none', boxShadow: 'none', filter: 'none', opacity: 1, zIndex: 1, position: 'relative', pointerEvents: 'auto', transition: 'none', textAlign: 'left', fontSize: '2rem', lineHeight: '1.2', letterSpacing: '0.02em', color: 'white !important' }}>Reports & Analytics</h2>
  <div style={{ height: '2rem' }}></div>
  {/* Stats Cards */}
  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, index) => (
          <div key={index} className="card hover-lift">
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <div className={`p-3 rounded-lg ${stat.color} bg-opacity-10`}>
                  <stat.icon size={24} className={stat.color} />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                  <p className="text-2xl font-bold">{stat.value}</p>
                </div>
              </div>
              <div className={`text-sm font-semibold ${stat.trendColor}`}>
                {stat.trend}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div style={{ height: '2rem' }}></div>

      {/* Charts and Analytics */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Enrollment Trends */}
        <div className="card xl:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold">Enrollment Trends</h3>
            <div className="flex space-x-2">
              <button className="btn btn-secondary text-sm">Monthly</button>
              <button className="btn btn-primary text-sm">Quarterly</button>
            </div>
          </div>
          
          <div className="space-y-6">
            {chartData.map((data, index) => (
              <div key={index} className="flex items-center space-x-4">
                <div className="w-16 text-sm font-medium">{data.month}</div>
                
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs text-gray-600">Students</span>
                    <span className="text-sm font-semibold">{data.students}</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-gradient-to-r from-blue-500 to-blue-600 h-2 rounded-full transition-all duration-500" 
                      style={{ width: `${(data.students / 160) * 100}%` }}
                    />
                  </div>
                </div>

                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs text-gray-600">Teachers</span>
                    <span className="text-sm font-semibold">{data.teachers}</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-gradient-to-r from-purple-500 to-purple-600 h-2 rounded-full transition-all duration-500" 
                      style={{ width: `${(data.teachers / 25) * 100}%` }}
                    />
                  </div>
                </div>

                <div className="w-20 text-right">
                  <div className="text-sm font-semibold">${(data.revenue / 1000).toFixed(0)}k</div>
                  <div className="text-xs text-gray-600">Revenue</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Activity */}
        <div className="card">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold">Recent Activity</h3>
            <Clock size={16} className="text-gray-400" />
          </div>
          
          <div className="space-y-4">
            {recentActivity.map((activity, index) => (
              <div key={index} className="flex items-start space-x-3 p-3 rounded-lg hover:bg-gray-50 transition-colors">
                <div className={`flex-shrink-0 w-8 h-8 ${activity.color} rounded-full flex items-center justify-center`}>
                  <activity.icon size={16} className="text-white" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium">{activity.message}</p>
                  <p className="text-xs text-gray-500">{activity.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
  </div>

  <div style={{ height: '2rem' }}></div>

  {/* Additional Analytics */}
  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
        <div className="card">
          <h3 className="text-lg font-semibold mb-4">Performance Metrics</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm">Course Completion Rate</span>
              <span className="text-sm font-semibold">87%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div className="bg-green-500 h-2 rounded-full" style={{ width: '87%' }} />
            </div>
            
            <div className="flex items-center justify-between">
              <span className="text-sm">Student Satisfaction</span>
              <span className="text-sm font-semibold">92%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div className="bg-blue-500 h-2 rounded-full" style={{ width: '92%' }} />
            </div>
            
            <div className="flex items-center justify-between">
              <span className="text-sm">Teacher Performance</span>
              <span className="text-sm font-semibold">94%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div className="bg-purple-500 h-2 rounded-full" style={{ width: '94%' }} />
            </div>
          </div>
        </div>

        <div className="card">
          <h3 className="text-lg font-semibold mb-4">Quick Actions</h3>
          <div className="grid grid-cols-2 gap-3">
            <button className="btn btn-secondary text-sm">
              <BarChart3 size={16} />
              Export Report
            </button>
            <button className="btn btn-secondary text-sm">
              <TrendingUp size={16} />
              View Analytics
            </button>
            <button className="btn btn-secondary text-sm">
              <Calendar size={16} />
              Schedule Report
            </button>
            <button className="btn btn-secondary text-sm">
              <Users size={16} />
              Manage Users
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReportsSection;
