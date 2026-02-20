import { createContext, useContext, useState } from 'react';

const SidebarContext = createContext();

export const useSidebar = () => {
  const context = useContext(SidebarContext);
  if (!context) {
    throw new Error('useSidebar must be used within a SidebarProvider');
  }
  return context;
};

export const SidebarProvider = ({ children }) => {
  const [selectedSubject, setSelectedSubject] = useState(null);
  const [selectedOption, setSelectedOption] = useState(null);
  const [selectedUnit, setSelectedUnit] = useState(null);
  const [selectedChapter, setSelectedChapter] = useState(null);
  const [chapterSection, setChapterSection] = useState('content'); // 'content', 'assignment', 'test'

  return (
    <SidebarContext.Provider
      value={{
        selectedSubject,
        setSelectedSubject,
        selectedOption,
        setSelectedOption,
        selectedUnit,
        setSelectedUnit,
        selectedChapter,
        setSelectedChapter,
        chapterSection,
        setChapterSection,
      }}
    >
      {children}
    </SidebarContext.Provider>
  );
};
