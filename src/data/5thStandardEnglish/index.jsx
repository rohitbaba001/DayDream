// 5th Standard English - Main Export File
// Import all data modules and combine them

import Chapters from './Chapters';
import ChapterScript from './ChapterScript';
import Assignment from './Assignment';
import AssignmentScript from './AssignmentScript';
import Photos from './Photos';

// Combine all data into a single structure
const get5thStandardEnglishData = () => {
  const allChapters = {};
  
  // Get all unique chapter names
  const chapterNames = new Set([
    ...Object.keys(Chapters),
    ...Object.keys(ChapterScript),
    ...Object.keys(Assignment),
    ...Object.keys(AssignmentScript),
    ...Object.keys(Photos)
  ]);
  
  // Build complete chapter data
  chapterNames.forEach(chapterName => {
    allChapters[chapterName] = {
      content: {
        video: Chapters[chapterName]?.content?.video || '',
        images: Photos[chapterName]?.content || [],
        transcript: ChapterScript[chapterName]?.content || []
      },
      assignment: {
        video: Chapters[chapterName]?.assignment?.video || '',
        images: Photos[chapterName]?.assignment || [],
        transcript: AssignmentScript[chapterName]?.transcript || [],
        assignmentTitle: Assignment[chapterName]?.assignmentTitle || "Things to do :",
        assignmentWords: Assignment[chapterName]?.assignmentWords || []
      },
      test: {
        video: Chapters[chapterName]?.test?.video || '',
        images: Photos[chapterName]?.test || [],
        transcript: ChapterScript[chapterName]?.test || []
      }
    };
  });
  
  return allChapters;
};

// Export individual modules for direct access if needed
export {
  Chapters,
  ChapterScript,
  Assignment,
  AssignmentScript,
  Photos
};

// Export combined data as default
export default get5thStandardEnglishData;
