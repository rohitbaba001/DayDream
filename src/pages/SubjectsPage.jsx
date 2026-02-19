import { useOutletContext } from 'react-router-dom';
import './SubjectsPage.css';

// PDF file path from public folder with default zoom ~120%
const englishBook = '/Books/5th Semi English (English).pdf#zoom=120';

function SubjectsPage() {
  const { selectedSubject, setSelectedSubject, selectedOption, selectedUnit } = useOutletContext();
  
  const subjects = [
    { name: 'English', image: '/BooksCover/English.png' },
    { name: 'Marathi', image: '/BooksCover/marathi.png' },
    { name: 'Math', image: '/BooksCover/image.png' },
    { name: 'ES-1', image: '/BooksCover/ES1.png' },
    { name: 'ES-2', image: '/BooksCover/ES2.png' },
    { name: 'Hindi', image: '/BooksCover/Hindi.png' }
  ];

  // Show PDF in browser viewer when Books is selected and subject is English
  if (selectedSubject === 'English' && selectedOption === 'Books') {
    return (
      <div className="subjects-page">
        <div className="pdf-viewer-container">
          <iframe
            src={englishBook}
            title="English Book"
            className="pdf-iframe"
          />
        </div>
      </div>
    );
  }

  return (
    <div className="subjects-page">
      {/* <h1 className="subjects-page-title">Subjects</h1> */}
      <div className="subjects-grid">
        {subjects.map((subject) => (
          <div 
            key={subject.name} 
            className="subject-card"
            onClick={() => setSelectedSubject(subject.name)}
          >
            <img 
              src={subject.image} 
              alt={subject.name}
              className="subject-card-image"
            />
            <h3>{subject.name}</h3>
          </div>
        ))}
      </div>
    </div>
  );
}

export default SubjectsPage;
