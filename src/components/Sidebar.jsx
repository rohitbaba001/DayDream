import { NavLink, useLocation, useNavigate } from 'react-router-dom';
import { FaBook, FaCalculator, FaFlask, FaHome, FaClock, FaClipboardList, FaFileAlt, FaClipboardCheck } from 'react-icons/fa';
import { useSidebar } from '../context/SidebarContext';
import './Sidebar.css';

function Sidebar({ selectedSubject, setSelectedSubject, selectedOption, setSelectedOption, selectedUnit, setSelectedUnit }) {
  const location = useLocation();
  const navigate = useNavigate();
  const { chapterSection, setChapterSection } = useSidebar();
  const isSubjectsPage = location.pathname === '/subjects';
  const isChapterPage = location.pathname.startsWith('/chapter/');
  
  // Extract chapter name from URL if on chapter page
  const chapterName = isChapterPage ? decodeURIComponent(location.pathname.split('/chapter/')[1]) : null;

  const menuItems = [
    { path: '/dashboard', label: 'Dashboard', icon: <FaHome /> },
    { path: '/timetable', label: 'TimeTable', icon: <FaClock /> },
    { path: '/subjects', label: 'Subjects', icon: <FaBook /> },
    { path: '/homework', label: 'HomeWork', icon: <FaClipboardList /> },
    { path: '/assignments', label: 'Assignments', icon: <FaFileAlt /> },
    { path: '/mock-question-papers', label: 'Mock Question Papers', icon: <FaClipboardCheck /> },
    { path: '/test', label: 'Test', icon: <FaClipboardCheck /> }
  ];

  const subjects = [
    { name: 'English', icon: <FaBook /> },
    { name: 'Marathi', icon: <FaBook /> },
    { name: 'Math', icon: <FaCalculator /> },
    { name: 'ES-1', icon: <FaFlask /> },
    { name: 'ES-2', icon: <FaFlask /> },
    { name: 'Hindi', icon: <FaBook /> }
  ];

  const subjectOptions = ['Content', 'Books', 'Notes'];
  
  // Different unit names for Math vs other subjects
  const getUnitsForSubject = (subject) => {
    if (subject === 'Math') {
      return ['Part 1', 'Part 2'];
    }
    return ['Unit One', 'Unit Two', 'Unit Three', 'Unit Four'];
  };
  
  const units = getUnitsForSubject(selectedSubject);
  
  const unitOneLessons = [
    'What a Bird Thought',
    'Daydreams',
    'Be a Good Listener',
    'Strawberries',
    'The Twelve Months',
    'Announcements',
    'Major Dhyan Chand',
    'Peer Profile'
  ];

  const mathPartOneLessons = [
    'Roman Numerals',
    'Number Work',
    'Addition And Substraction',
    'Multiplication And Division',
    'Fractions',
    'Angles',
    'Circles'
  ];

  // If on chapter page, show chapter-specific menu
  if (isChapterPage && chapterName) {
    return (
      <aside className="sidebar">
        <nav className="sidebar-nav">
          <button 
            className="sidebar-back-btn"
            onClick={() => {
              setChapterSection('content');
              navigate('/subjects');
            }}
          >
            Back
          </button>
          <div className="sidebar-subject-options">
            <div 
              className={`sidebar-subject-item ${chapterSection === 'content' ? 'active' : ''}`}
              onClick={() => setChapterSection('content')}
            >
              {chapterName}
            </div>
            <div 
              className={`sidebar-subject-item ${chapterSection === 'assignment' ? 'active' : ''}`}
              onClick={() => setChapterSection('assignment')}
            >
              Chapter Assignment
            </div>
            <div 
              className={`sidebar-subject-item ${chapterSection === 'test' ? 'active' : ''}`}
              onClick={() => setChapterSection('test')}
            >
              Chapter Test
            </div>
          </div>
        </nav>
      </aside>
    );
  }

  // If Content is selected and a unit is selected, show lessons (works on both subjects and chapter pages)
  if ((isSubjectsPage || isChapterPage) && selectedSubject && selectedOption === 'Content' && selectedUnit) {
    let lessons = [];
    
    // Get lessons based on subject and unit/part
    if (selectedSubject === 'Math') {
      if (selectedUnit === 'Part 1') {
        lessons = mathPartOneLessons;
      } else if (selectedUnit === 'Part 2') {
        lessons = []; // Add Part 2 lessons here when available
      }
    } else {
      // For other subjects (English, etc.)
      if (selectedUnit === 'Unit One') {
        lessons = unitOneLessons;
      }
      // Add other units as needed
    }
    
    return (
      <aside className="sidebar">
        <nav className="sidebar-nav">
          <button 
            className="sidebar-back-btn"
            onClick={() => {
              setSelectedUnit(null);
              if (isChapterPage) {
                navigate('/subjects');
              }
            }}
          >
            Back
          </button>
          <div className="sidebar-subject-options">
            {lessons.map((lesson, index) => (
              <div 
                key={index} 
                className="sidebar-subject-item"
                onClick={() => {
                  navigate(`/chapter/${encodeURIComponent(lesson)}`);
                }}
              >
                {index + 1}) {lesson}
              </div>
            ))}
          </div>
        </nav>
      </aside>
    );
  }

  // If Content is selected, show units (works on both subjects and chapter pages)
  if ((isSubjectsPage || isChapterPage) && selectedSubject && selectedOption === 'Content') {
    return (
      <aside className="sidebar">
        <nav className="sidebar-nav">
          <button 
            className="sidebar-back-btn"
            onClick={() => {
              setSelectedOption(null);
              setSelectedUnit(null);
              if (isChapterPage) {
                navigate('/subjects');
              }
            }}
          >
            Back
          </button>
          <div className="sidebar-subject-options">
            {units.map((unit) => (
              <div 
                key={unit} 
                className={`sidebar-subject-item ${selectedUnit === unit ? 'active' : ''}`}
                onClick={() => setSelectedUnit(unit)}
              >
                {unit}
              </div>
            ))}
          </div>
        </nav>
      </aside>
    );
  }

  // If a specific subject is selected, show subject options (works on both subjects and chapter pages)
  if ((isSubjectsPage || isChapterPage) && selectedSubject) {
    return (
      <aside className="sidebar">
        <nav className="sidebar-nav">
          <button 
            className="sidebar-back-btn"
            onClick={() => {
              setSelectedSubject(null);
              setSelectedOption(null);
              setSelectedUnit(null);
              if (isChapterPage) {
                navigate('/subjects');
              }
            }}
          >
            Back To Menu
          </button>
          <div className="sidebar-subject-options">
            {subjectOptions.map((option) => (
              <div 
                key={option} 
                className={`sidebar-subject-item ${selectedOption === option ? 'active' : ''}`}
                onClick={() => {
                  setSelectedOption(option);
                  setSelectedUnit(null);
                }}
              >
                {option}
              </div>
            ))}
          </div>
        </nav>
      </aside>
    );
  }

  // If on subjects page but no subject selected, show subjects list
  if (isSubjectsPage) {
    return (
      <aside className="sidebar">
        <nav className="sidebar-nav">
          <button 
            className="sidebar-back-btn"
            onClick={() => navigate('/dashboard')}
          >
            Back To Menu
          </button>
          <div className="sidebar-subjects">
            {subjects.map((subject) => (
              <div 
                key={subject.name} 
                className="sidebar-subject-item"
                onClick={() => setSelectedSubject(subject.name)}
              >
                <span className="subject-icon">{subject.icon}</span>
                <span>{subject.name}</span>
              </div>
            ))}
          </div>
        </nav>
      </aside>
    );
  }

  return (
    <aside className="sidebar">
      <nav className="sidebar-nav">
        {menuItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `sidebar-item ${isActive ? 'active' : ''}`
            }
          >
            <span className="sidebar-icon">{item.icon}</span>
            <span>{item.label}</span>
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}

export default Sidebar;
