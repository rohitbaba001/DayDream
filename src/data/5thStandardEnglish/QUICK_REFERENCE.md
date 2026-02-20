# Quick Reference Guide - 5th Standard English

## 🎯 I Want To...

### Add a New Chapter
1. Open `Chapters.jsx` → Add video paths
2. Open `Photos.jsx` → Add image paths
3. Open `ChapterScript.jsx` → Add transcripts (optional)
4. Open `Assignment.jsx` → Add word list (optional)
5. Open `AssignmentScript.jsx` → Add questions (optional)

### Update Chapter Video
→ Edit `Chapters.jsx`

### Update Chapter Images
→ Edit `Photos.jsx`

### Update Chapter Transcript
→ Edit `ChapterScript.jsx`

### Update Assignment Words
→ Edit `Assignment.jsx`

### Update Assignment Questions
→ Edit `AssignmentScript.jsx`

---

## 📋 File Cheat Sheet

| File | Contains | Example |
|------|----------|---------|
| `Chapters.jsx` | Video paths | `video: '/my-video.mp4'` |
| `Photos.jsx` | Image paths | `images: ['/img1.png']` |
| `ChapterScript.jsx` | Video transcripts | `{ start: 0, end: 20, text: "..." }` |
| `Assignment.jsx` | Word lists | `assignmentWords: ['1) word']` |
| `AssignmentScript.jsx` | Assignment questions | `{ start: 0, end: 30, text: "Q1..." }` |

---

## 🔥 Common Tasks

### Task 1: Add New Chapter "The Clever Tailor"

**Chapters.jsx:**
```javascript
'The Clever Tailor': {
  content: { video: '/tailor-content.mp4' },
  assignment: { video: '/tailor-assignment.mp4' },
  test: { video: '/tailor-test.mp4' }
},
```

**Photos.jsx:**
```javascript
'The Clever Tailor': {
  content: ['/tailor-page1.png'],
  assignment: ['/blackboard.png'],
  test: ['/tailor-test.png']
},
```

**Done!** (Other files optional)

---

### Task 2: Add More Images to Existing Chapter

**Photos.jsx:**
```javascript
'Daydreams': {
  content: [
    '/daydreamspage.png',
    '/daydreamspagee.png',
    '/new-image.png'  // ← Add here
  ],
  assignment: ['/blackboard.png'],
  test: ['/E1poem.png']
},
```

---

### Task 3: Add Transcript to Chapter

**ChapterScript.jsx:**
```javascript
'My Chapter': {
  content: [
    { start: 0, end: 20, text: "First 20 seconds..." },
    { start: 20, end: 40, text: "Next 20 seconds..." },
    { start: 40, end: 60, text: "And so on..." }
  ],
  assignment: [],
  test: []
},
```

---

### Task 4: Add Assignment Words

**Assignment.jsx:**
```javascript
'My Chapter': {
  assignmentTitle: "Things to do :",
  assignmentWords: [
    '1) beautiful',
    '2) garden',
    '3) flowers',
    '4) sunshine'
  ]
},
```

---

### Task 5: Add Assignment Questions

**AssignmentScript.jsx:**
```javascript
'My Chapter': {
  transcript: [
    { start: 0, end: 30, text: "Question 1: Who was the main character?" },
    { start: 30, end: 60, text: "Question 2: What happened in the story?" },
    { start: 60, end: 90, text: "Question 3: Why did they do that?" }
  ]
},
```

---

## ⚠️ Important Rules

1. **Chapter names must be EXACTLY the same** in all files
2. **Video/image paths must start with `/`** (e.g., `/video.mp4`)
3. **Put files in `/public` folder** before referencing them
4. **Timestamps are in seconds** (not milliseconds)
5. **Arrays need `[]` brackets**, objects need `{}` braces

---

## 🎨 Template for New Chapter

Copy and paste this into each file:

**Chapters.jsx:**
```javascript
'CHAPTER_NAME': {
  content: { video: '/CHAPTER_NAME-content.mp4' },
  assignment: { video: '/CHAPTER_NAME-assignment.mp4' },
  test: { video: '/CHAPTER_NAME-test.mp4' }
},
```

**Photos.jsx:**
```javascript
'CHAPTER_NAME': {
  content: ['/CHAPTER_NAME-page1.png'],
  assignment: ['/blackboard.png'],
  test: ['/CHAPTER_NAME-test.png']
},
```

**ChapterScript.jsx:**
```javascript
'CHAPTER_NAME': {
  content: [],
  assignment: [],
  test: []
},
```

**Assignment.jsx:**
```javascript
'CHAPTER_NAME': {
  assignmentTitle: "Things to do :",
  assignmentWords: []
},
```

**AssignmentScript.jsx:**
```javascript
'CHAPTER_NAME': {
  transcript: []
},
```

Replace `CHAPTER_NAME` with your actual chapter name!

---

## 🐛 Quick Fixes

**Chapter not showing?**
→ Check spelling is identical in all files

**Video not playing?**
→ File must be in `/public` folder

**Images not loading?**
→ Path must start with `/`

**Transcript not syncing?**
→ Check start/end times don't overlap

---

## 📞 More Help?

- Detailed guide: `README.md`
- Structure overview: `STRUCTURE.md`
- This file: `QUICK_REFERENCE.md`
