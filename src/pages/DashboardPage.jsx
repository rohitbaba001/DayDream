import { FaBook, FaClipboardList, FaClock, FaChartLine, FaBell, FaCalendarAlt, FaTrophy, FaUserGraduate } from 'react-icons/fa';
import './DashboardPage.css';

function DashboardPage() {
  const stats = [
    { icon: <FaUserGraduate />, label: 'Subjects', value: '6', color: '#4CAF50' },
    { icon: <FaUserGraduate />, label: 'Assignments', value: '12', color: '#2196F3' },
    { icon: <FaUserGraduate />, label: 'Hours Studied', value: '24', color: '#FF9800' },
    { icon: <FaUserGraduate />, label: 'Tests Completed', value: '8', color: '#9C27B0' }
  ];

  const recentActivities = [
    { subject: 'English', activity: 'Completed Chapter 3', time: '2 hours ago' },
    { subject: 'Math', activity: 'Submitted Assignment 5', time: '5 hours ago' },
    { subject: 'ES-1', activity: 'Watched Video Lecture', time: '1 day ago' },
    { subject: 'Hindi', activity: 'Practice Test Completed', time: '2 days ago' }
  ];

  const upcomingTasks = [
    { task: 'Math Assignment Due', date: 'Tomorrow', priority: 'high' },
    { task: 'English Test', date: 'Feb 20', priority: 'high' },
    { task: 'ES-2 Project Submission', date: 'Feb 22', priority: 'medium' },
    { task: 'Marathi Homework', date: 'Feb 25', priority: 'low' }
  ];

  const weeklyProgress = [
    { day: 'Mon', hours: 3 },
    { day: 'Tue', hours: 4 },
    { day: 'Wed', hours: 2 },
    { day: 'Thu', hours: 5 },
    { day: 'Fri', hours: 3 },
    { day: 'Sat', hours: 6 },
    { day: 'Sun', hours: 1 }
  ];

  return (
    <div className="dashboard-page">
      <div className="dashboard-header">
        <div>
          <h1>Welcome Back, Student!</h1>
          <p>Here's what's happening with your studies today</p>
        </div>
        {/* <div className="header-icon">
          <FaUserGraduate />
        </div> */}
      </div>

      {/* Stats Cards */}
      <div className="stats-grid">
        {stats.map((stat, index) => (
          <div key={index} className={`stat-card ${stat.label === 'Assignments' ? 'assignments-card' : ''} ${stat.label === 'Hours Studied' ? 'hours-card' : ''} ${stat.label === 'Subjects' ? 'subjects-card' : ''} ${stat.label === 'Tests Completed' ? 'tests-card' : ''}`}>
            <div className="stat-content">
              <div className="stat-info">
                <h3>{stat.value}</h3>
                <p>{stat.label}</p>
              </div>
              <div className="stat-icon" style={{ color: stat.color }}>
                {stat.icon}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="dashboard-grid">
        {/* Upcoming Tasks */}
        <div className="dashboard-card tasks-card">
          <div className="card-header">
            <h2><FaCalendarAlt /> Upcoming Tasks</h2>
          </div>
          <div className="tasks-list">
            {upcomingTasks.map((task, index) => (
              <div key={index} className={`task-item task-${task.priority}`}>
                <div className="task-content">
                  <span className={`priority-indicator ${task.priority}`}></span>
                  <p className="task-name">{task.task}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="dashboard-card quick-actions-card">
          <div className="card-header">
            <h2>Quick Actions</h2>
          </div>
          <div className="quick-actions">
            <button className="action-btn subjects-btn">
              <div className="action-icon">
                <FaBook />
              </div>
              <span>Browse Subjects</span>
            </button>
            <button className="action-btn assignments-btn">
              <div className="action-icon">
                <FaClipboardList />
              </div>
              <span>View Assignments</span>
            </button>
            <button className="action-btn timetable-btn">
              <div className="action-icon">
                <FaClock />
              </div>
              <span>Check Timetable</span>
            </button>
            <button className="action-btn test-btn">
              <div className="action-icon">
                <FaTrophy />
              </div>
              <span>Take a Test</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default DashboardPage;
