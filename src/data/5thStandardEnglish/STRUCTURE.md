# 5th Standard English - Folder Structure Overview

## 📁 Complete File Organization

```
src/data/5thStandardEnglish/
│
├── 📄 Chapters.jsx              ← Video paths for all chapters
├── 📄 ChapterScript.jsx         ← Transcripts for chapter content videos
├── 📄 Assignment.jsx            ← Assignment titles and word lists
├── 📄 AssignmentScript.jsx      ← Transcripts for assignment videos
├── 📄 Photos.jsx                ← Image paths for all sections
├── 📄 index.jsx                 ← Combines all data (auto-generated)
├── 📄 README.md                 ← Detailed usage guide
└── 📄 STRUCTURE.md              ← This file
```

## 🎯 Purpose of Each File

### 1. **Chapters.jsx** - Video Management
**What it contains:** Video file paths for each chapter
**When to edit:** When adding new chapter videos or updating video files

```javascript
'Chapter Name': {
  content: { video: '/content-video.mp4' },
  assignment: { video: '/assignment-video.mp4' },
  test: { video: '/test-video.mp4' }
}
```

### 2. **ChapterScript.jsx** - Content Transcripts
**What it contains:** Time-synced text that appears during chapter videos
**When to edit:** When adding subtitles/transcripts for chapter content

```javascript
'Chapter Name': {
  content: [
    { start: 0, end: 20, text: "Transcript text..." }
  ]
}
```

### 3. **Assignment.jsx** - Assignment Data
**What it contains:** Assignment titles and word lists to display
**When to edit:** When adding vocabulary words or assignment instructions

```javascript
'Chapter Name': {
  assignmentTitle: "Things to do :",
  assignmentWords: ['1) word1', '2) word2']
}
```

### 4. **AssignmentScript.jsx** - Assignment Transcripts
**What it contains:** Time-synced questions/instructions for assignment videos
**When to edit:** When adding questions that appear during assignment videos

```javascript
'Chapter Name': {
  transcript: [
    { start: 0, end: 30, text: "Question 1: What is...?" }
  ]
}
```

### 5. **Photos.jsx** - Image Management
**What it contains:** Image file paths for all sections
**When to edit:** When adding or changing images for any chapter section

```javascript
'Chapter Name': {
  content: ['/image1.png', '/image2.png'],
  assignment: ['/assignment-image.png'],
  test: ['/test-image.png']
}
```

### 6. **index.jsx** - Data Combiner (Auto-generated)
**What it does:** Automatically combines all data from other files
**When to edit:** Never! This file works automatically

## 🚀 Quick Start Guide

### Adding a Brand New Chapter

**Step 1:** Add to `Chapters.jsx`
```javascript
'My New Chapter': {
  content: { video: '/my-chapter-content.mp4' },
  assignment: { video: '/my-chapter-assignment.mp4' },
  test: { video: '/my-chapter-test.mp4' }
},
```

**Step 2:** Add to `Photos.jsx`
```javascript
'My New Chapter': {
  content: ['/my-chapter-page1.png'],
  assignment: ['/blackboard.png'],
  test: ['/my-chapter-test.png']
},
```

**Step 3:** Add to `ChapterScript.jsx`
```javascript
'My New Chapter': {
  content: [
    { start: 0, end: 30, text: "Welcome to this chapter..." }
  ],
  assignment: [],
  test: []
},
```

**Step 4:** Add to `Assignment.jsx`
```javascript
'My New Chapter': {
  assignmentTitle: "Things to do :",
  assignmentWords: ['1) new', '2) words', '3) here']
},
```

**Step 5:** Add to `AssignmentScript.jsx`
```javascript
'My New Chapter': {
  transcript: [
    { start: 0, end: 30, text: "First question..." }
  ]
},
```

**Done!** The chapter will automatically appear in the application.

## 📊 Data Flow Diagram

```
Chapters.jsx ────┐
ChapterScript.jsx ─┤
Assignment.jsx ────┼──→ index.jsx ──→ ChapterPage.jsx ──→ Display
AssignmentScript.jsx ─┤
Photos.jsx ────────┘
```

## ✅ Benefits

1. **Separation of Concerns**: Each file handles one type of data
2. **Easy Updates**: Know exactly where to add/edit content
3. **No Code Changes**: Add content without touching React components
4. **Scalable**: Can easily add 50+ chapters
5. **Maintainable**: Clear structure for team collaboration
6. **Version Control Friendly**: Small, focused files

## 🎓 Example: Current Chapters

### What a Bird Thought
- ✅ Content video with full transcript
- ✅ Images for content display
- ⚠️ Assignment section (empty)
- ⚠️ Test section (placeholder)

### Daydreams
- ✅ Content video with images
- ✅ Assignment video with questions
- ✅ Assignment word list (8 words)
- ⚠️ Test section (placeholder)

## 🔧 Maintenance Tips

1. **Keep chapter names consistent** across all files
2. **Use absolute paths** for videos/images (start with `/`)
3. **Test timestamps** to ensure transcripts sync properly
4. **Backup data** before making large changes
5. **Follow naming conventions** for new chapters

## 📝 Naming Conventions

- **Chapter Names**: Use title case with spaces (e.g., "What a Bird Thought")
- **Video Files**: Use lowercase with hyphens (e.g., "what-a-bird-thought.mp4")
- **Image Files**: Use lowercase with hyphens (e.g., "chapter-1-page-1.png")

## 🆘 Troubleshooting

**Problem:** Chapter not showing up
**Solution:** Check that chapter name is exactly the same in all files

**Problem:** Video not playing
**Solution:** Verify video file is in `/public` folder and path is correct

**Problem:** Images not displaying
**Solution:** Check image paths start with `/` and files exist in `/public`

**Problem:** Transcript not syncing
**Solution:** Verify start/end times are in seconds and don't overlap

## 📞 Need Help?

Refer to `README.md` for detailed examples and step-by-step instructions.
