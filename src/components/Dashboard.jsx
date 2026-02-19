import { useState } from 'react';
import Navbar from './Navbar';
import Sidebar from './Sidebar';
import { Outlet } from 'react-router-dom';
import './Dashboard.css';

function Dashboard() {
  const [selectedSubject, setSelectedSubject] = useState(null);
  const [selectedOption, setSelectedOption] = useState(null);
  const [selectedUnit, setSelectedUnit] = useState(null);

  return (
    <div className="dashboard-layout">
      <Navbar />
      <div className="dashboard-content">
        <Sidebar 
          selectedSubject={selectedSubject} 
          setSelectedSubject={setSelectedSubject}
          selectedOption={selectedOption}
          setSelectedOption={setSelectedOption}
          selectedUnit={selectedUnit}
          setSelectedUnit={setSelectedUnit}
        />
        <main className="main-content">
          <Outlet context={{ 
            selectedSubject, 
            setSelectedSubject, 
            selectedOption, 
            setSelectedOption,
            selectedUnit,
            setSelectedUnit
          }} />
        </main>
      </div>
    </div>
  );
}

export default Dashboard;
