# 5th Standard English - Content Management

This folder contains all the content data for 5th Standard English chapters, organized into separate files for easy management and updates.

## File Structure

```
5thStandardEnglish/
├── Chapters.jsx          - Video paths for each chapter
├── ChapterScript.jsx     - Transcripts/subtitles for chapter videos
├── Assignment.jsx        - Assignment titles and word lists
├── AssignmentScript.jsx  - Transcripts for assignment videos
├── Photos.jsx           - Image paths for all sections
├── index.jsx            - Combines all data (used by ChapterPage)
└── README.md            - This file
```

## How to Add New Content

### 1. Adding a New Chapter

**Step 1: Add videos in `Chapters.jsx`**
```javascript
'New Chapter Name': {
  content: {
    video: '/path-to-content-video.mp4',
  },
  assignment: {
    video: '/path-to-assignment-video.mp4',
  },
  test: {
    video: '/path-to-test-video.mp4',
  }
},
```

**Step 2: Add images in `Photos.jsx`**
```javascript
'New Chapter Name': {
  content: ['/image1.png', '/image2.png'],
  assignment: ['/assignment-image.png'],
  test: ['/test-image.png']
},
```

**Step 3: Add transcripts in `ChapterScript.jsx`**
```javascript
'New Chapter Name': {
  content: [
    { start: 0, end: 20, text: "First segment text..." },
    { start: 20, end: 40, text: "Second segment text..." },
  ],
  assignment: [],
  test: []
},
```

**Step 4: Add assignment details in `Assignment.jsx`**
```javascript
'New Chapter Name': {
  assignmentTitle: "Things to do :",
  assignmentWords: [
    '1) word1',
    '2) word2',
    '3) word3'
  ]
},
```

**Step 5: Add assignment transcript in `AssignmentScript.jsx`**
```javascript
'New Chapter Name': {
  transcript: [
    { start: 0, end: 30, text: "Question 1: What is...?" },
    { start: 30, end: 60, text: "Question 2: How did...?" },
  ]
},
```

### 2. Updating Existing Content

Simply find the chapter name in the appropriate file and update the values.

**Example: Adding more images to a chapter**
```javascript
// In Photos.jsx
'Daydreams': {
  content: [
    '/daydreamspage.png', 
    '/daydreamspagee.png',
    '/new-image.png'  // Add new image here
  ],
  assignment: ['/blackboard.png'],
  test: ['/E1poem.png']
},
```

### 3. Updating Transcripts

**Example: Adding more transcript segments**
```javascript
// In ChapterScript.jsx
'What a Bird Thought': {
  content: [
    { start: 0, end: 20, text: "Existing text..." },
    { start: 20, end: 40, text: "Existing text..." },
    { start: 324, end: 350, text: "New segment text..." },  // Add new segment
  ],
  assignment: [],
  test: []
},
```

## Important Notes

1. **Chapter Names Must Match**: Use the exact same chapter name across all files
2. **Video Paths**: Place videos in the `public` folder and reference with `/filename.mp4`
3. **Image Paths**: Place images in the `public` folder and reference with `/filename.png`
4. **Timestamps**: Use seconds for start/end times in transcripts
5. **Array Format**: Images and transcripts are arrays, so use `[]` brackets

## Usage in Code

The `ChapterPage.jsx` component imports data like this:

```javascript
import get5thStandardEnglishData from '../data/5thStandardEnglish';

const chapterContent = get5thStandardEnglishData();
const chapterData = chapterContent[chapterName];
```

## Benefits of This Structure

✅ **Easy to Update**: Each type of content is in its own file
✅ **Clear Organization**: Know exactly where to add new content
✅ **No Code Changes**: Add content without touching component logic
✅ **Scalable**: Easy to add many chapters
✅ **Maintainable**: Clear separation of data and presentation

## Quick Reference

| To Add/Update... | Edit This File... |
|-----------------|-------------------|
| Video paths | `Chapters.jsx` |
| Video transcripts | `ChapterScript.jsx` |
| Images | `Photos.jsx` |
| Assignment words | `Assignment.jsx` |
| Assignment questions | `AssignmentScript.jsx` |

## Example: Complete New Chapter

```javascript
// 1. Chapters.jsx
'The Clever Tailor': {
  content: { video: '/tailor-content.mp4' },
  assignment: { video: '/tailor-assignment.mp4' },
  test: { video: '/tailor-test.mp4' }
},

// 2. Photos.jsx
'The Clever Tailor': {
  content: ['/tailor-page1.png', '/tailor-page2.png'],
  assignment: ['/blackboard.png'],
  test: ['/tailor-test.png']
},

// 3. ChapterScript.jsx
'The Clever Tailor': {
  content: [
    { start: 0, end: 30, text: "Once upon a time..." },
  ],
  assignment: [],
  test: []
},

// 4. Assignment.jsx
'The Clever Tailor': {
  assignmentTitle: "Things to do :",
  assignmentWords: ['1) clever', '2) tailor', '3) thread']
},

// 5. AssignmentScript.jsx
'The Clever Tailor': {
  transcript: [
    { start: 0, end: 30, text: "Who was the main character?" },
  ]
},
```

That's it! The chapter will automatically appear in the application.
