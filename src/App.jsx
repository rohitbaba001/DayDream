import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { SidebarProvider } from './context/SidebarContext';
import Login from './Auth/Login';
import Dashboard from './components/Dashboard';
import DashboardPage from './pages/DashboardPage';
import TimeTablePage from './pages/TimeTablePage';
import SubjectsPage from './pages/SubjectsPage';
import HomeWorkPage from './pages/HomeWorkPage';
import AssignmentsPage from './pages/AssignmentsPage';
import MockQuestionPapersPage from './pages/MockQuestionPapersPage';
import TestPage from './pages/TestPage';
import ChapterPage from './pages/ChapterPage';

function App() {
  return (
    <SidebarProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/" element={<Navigate to="/login" replace />} />
          <Route path="/dashboard" element={<Dashboard />}>
            <Route index element={<DashboardPage />} />
          </Route>
          <Route path="/timetable" element={<Dashboard />}>
            <Route index element={<TimeTablePage />} />
          </Route>
          <Route path="/subjects" element={<Dashboard />}>
            <Route index element={<SubjectsPage />} />
          </Route>
          <Route path="/homework" element={<Dashboard />}>
            <Route index element={<HomeWorkPage />} />
          </Route>
          <Route path="/assignments" element={<Dashboard />}>
            <Route index element={<AssignmentsPage />} />
          </Route>
          <Route path="/mock-question-papers" element={<Dashboard />}>
            <Route index element={<MockQuestionPapersPage />} />
          </Route>
          <Route path="/test" element={<Dashboard />}>
            <Route index element={<TestPage />} />
          </Route>
          <Route path="/chapter/:chapterName" element={<ChapterPage />} />
        </Routes>
      </BrowserRouter>
    </SidebarProvider>
  );
}

export default App;
