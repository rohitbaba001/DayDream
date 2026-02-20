import { useParams } from 'react-router-dom';
import { useRef, useEffect, useState } from 'react';
import { useSidebar } from '../context/SidebarContext';
import { FaChevronLeft, FaChevronRight, FaArrowDown } from 'react-icons/fa';
import Sidebar from '../components/Sidebar';
import get5thStandardEnglishData from '../data/5thStandardEnglish';
import get5thStandardMathData from '../data/5thStandardMath';
import './ChapterPage.css';

function ChapterPage() {
  const { chapterName } = useParams();
  const {
    selectedSubject,
    setSelectedSubject,
    selectedOption,
    setSelectedOption,
    selectedUnit,
    setSelectedUnit,
    chapterSection,
    setChapterSection,
  } = useSidebar();
  
  const [currentTime, setCurrentTime] = useState(0);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [quizAnswer, setQuizAnswer] = useState(null);
  const [quiz2Answer, setQuiz2Answer] = useState(null);
  const [quiz3Answer, setQuiz3Answer] = useState(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const [showQuiz2Explanation, setShowQuiz2Explanation] = useState(false);
  const [showQuiz3Explanation, setShowQuiz3Explanation] = useState(false);
  const videoRef = useRef(null);
  const hasQuizPausedRef = useRef(false);
  const hasQuiz2PausedRef = useRef(false);
  const hasQuiz3PausedRef = useRef(false);
  const quizContainerRef = useRef(null);
  const quiz2ContainerRef = useRef(null);
  const quiz3ContainerRef = useRef(null);
  const videoContainerRef = useRef(null);

  // Reset to content when component mounts
  useEffect(() => {
    setChapterSection('content');
    setQuizAnswer(null);
    setQuiz2Answer(null);
    setQuiz3Answer(null);
    setShowExplanation(false);
    setShowQuiz2Explanation(false);
    setShowQuiz3Explanation(false);
    hasQuizPausedRef.current = false;
    hasQuiz2PausedRef.current = false;
    hasQuiz3PausedRef.current = false;
  }, [chapterName, setChapterSection]);

  // Reset image index and video time when section changes
  useEffect(() => {
    setCurrentImageIndex(0);
    setCurrentTime(0);
    setQuizAnswer(null);
    setQuiz2Answer(null);
    setQuiz3Answer(null);
    setShowExplanation(false);
    setShowQuiz2Explanation(false);
    setShowQuiz3Explanation(false);
    hasQuizPausedRef.current = false;
    hasQuiz2PausedRef.current = false;
    hasQuiz3PausedRef.current = false;
    if (videoRef.current) {
      videoRef.current.currentTime = 0;
      videoRef.current.load();
    }
  }, [chapterSection]);

  // Determine which subject data to use based on chapter name
  const decodedChapterName = decodeURIComponent(chapterName);
  
  // Math chapters
  const mathChapters = [
    'Roman Numerals',
    'Number Work',
    'Addition And Substraction',
    'Multiplication And Division',
    'Fractions',
    'Angles',
    'Circles'
  ];
  
  // Get appropriate data based on chapter
  const isMathChapter = mathChapters.includes(decodedChapterName);
  const chapterContent = isMathChapter ? get5thStandardMathData() : get5thStandardEnglishData();
  
  const chapterData = chapterContent[decodedChapterName] || chapterContent['What a Bird Thought'];
  const content = chapterData[chapterSection] || chapterData.content;
  const transcript = content.transcript;
  
  // Get assignment-specific data
  const assignmentTitle = content.assignmentTitle || "Things to do :";
  const assignmentWords = content.assignmentWords || [];

  useEffect(() => {
    const video = videoRef.current;
    if (video) {
      const handleTimeUpdate = () => {
        const time = Math.floor(video.currentTime);
        setCurrentTime(time);
        
        const isRomanNumeralsChapter = decodedChapterName === 'Roman Numerals';
        const isContentSection = chapterSection === 'content';
        
        // Pause video at 16 seconds or later if quiz 1 is not answered
        if (time >= 16 && time < 30 && !quizAnswer && isRomanNumeralsChapter && isContentSection) {
          if (!video.paused) {
            video.pause();
            hasQuizPausedRef.current = true;
          }
        }
        
        // Pause video at 30 seconds or later if quiz 2 is not answered
        if (time >= 30 && time < 62 && !quiz2Answer && isRomanNumeralsChapter && isContentSection) {
          if (!video.paused) {
            video.pause();
            hasQuiz2PausedRef.current = true;
          }
        }
        
        // Pause video at 62 seconds or later if quiz 3 is not answered
        if (time >= 62 && !quiz3Answer && isRomanNumeralsChapter && isContentSection) {
          if (!video.paused) {
            video.pause();
            hasQuiz3PausedRef.current = true;
          }
        }
      };
      
      const handleSeeking = () => {
        const time = Math.floor(video.currentTime);
        const isRomanNumeralsChapter = decodedChapterName === 'Roman Numerals';
        const isContentSection = chapterSection === 'content';
        
        // If seeking to 16-29 seconds and quiz 1 not answered, pause immediately
        if (time >= 16 && time < 30 && !quizAnswer && isRomanNumeralsChapter && isContentSection) {
          video.pause();
        }
        // If seeking to 30-61 seconds and quiz 2 not answered, pause immediately
        if (time >= 30 && time < 62 && !quiz2Answer && isRomanNumeralsChapter && isContentSection) {
          video.pause();
        }
        // If seeking to 62+ seconds and quiz 3 not answered, pause immediately
        if (time >= 62 && !quiz3Answer && isRomanNumeralsChapter && isContentSection) {
          video.pause();
        }
      };
      
      const handleSeeked = () => {
        const time = Math.floor(video.currentTime);
        const isRomanNumeralsChapter = decodedChapterName === 'Roman Numerals';
        const isContentSection = chapterSection === 'content';
        
        // After seeking, if at 16-29 seconds and quiz 1 not answered, ensure paused
        if (time >= 16 && time < 30 && !quizAnswer && isRomanNumeralsChapter && isContentSection) {
          video.pause();
        }
        // After seeking, if at 30-61 seconds and quiz 2 not answered, ensure paused
        if (time >= 30 && time < 62 && !quiz2Answer && isRomanNumeralsChapter && isContentSection) {
          video.pause();
        }
        // After seeking, if at 62+ seconds and quiz 3 not answered, ensure paused
        if (time >= 62 && !quiz3Answer && isRomanNumeralsChapter && isContentSection) {
          video.pause();
        }
      };
      
      const handlePlay = () => {
        const time = Math.floor(video.currentTime);
        const isRomanNumeralsChapter = decodedChapterName === 'Roman Numerals';
        const isContentSection = chapterSection === 'content';
        
        // Prevent playing if quiz 1 is active and not answered
        if (time >= 16 && time < 30 && !quizAnswer && isRomanNumeralsChapter && isContentSection) {
          video.pause();
        }
        // Prevent playing if quiz 2 is active and not answered
        if (time >= 30 && time < 62 && !quiz2Answer && isRomanNumeralsChapter && isContentSection) {
          video.pause();
        }
        // Prevent playing if quiz 3 is active and not answered
        if (time >= 62 && !quiz3Answer && isRomanNumeralsChapter && isContentSection) {
          video.pause();
        }
      };
      
      const handleLoadedMetadata = () => {
        // Video loaded
      };
      
      video.addEventListener('timeupdate', handleTimeUpdate);
      video.addEventListener('seeking', handleSeeking);
      video.addEventListener('seeked', handleSeeked);
      video.addEventListener('play', handlePlay);
      video.addEventListener('loadedmetadata', handleLoadedMetadata);
      
      return () => {
        video.removeEventListener('timeupdate', handleTimeUpdate);
        video.removeEventListener('seeking', handleSeeking);
        video.removeEventListener('seeked', handleSeeked);
        video.removeEventListener('play', handlePlay);
        video.removeEventListener('loadedmetadata', handleLoadedMetadata);
      };
    }
  }, [decodedChapterName, chapterSection, quizAnswer, quiz2Answer, quiz3Answer]);

  // Determine what to show on blackboard based on video time
  const getBlackboardContent = () => {
    if (chapterSection === 'assignment' && currentTime >= 103) {
      return ['Answer:', 'He wanted to tell them not to fight over things that they didn\'t even have yet.'];
    } else if (chapterSection === 'assignment' && currentTime >= 90) {
      return ['Answer:', 'No, he did not have a field'];
    } else if (chapterSection === 'assignment' && currentTime >= 73) {
      return ['Answer:', 'He said he was driving away their greedy cows.'];
    } else if (chapterSection === 'assignment' && currentTime >= 56) {
      return ['Answer:', 'He wanted to sell the extra milk in the market.'];
    } else if (chapterSection === 'assignment' && currentTime >= 40) {
      return ['Answer:', 'She planned to use earthen pots and send milk to her sister.'];
    } else if (chapterSection === 'assignment' && currentTime >= 26) {
      return ['Answer:', 'The husband wanted to buy a few cows'];
    }
    return assignmentWords;
  };
  
  const blackboardContent = getBlackboardContent();

  // Auto-scroll to quiz when it appears
  useEffect(() => {
    if (decodedChapterName === 'Roman Numerals' && chapterSection === 'content' && currentTime >= 16 && !quizAnswer && quizContainerRef.current) {
      setTimeout(() => {
        quizContainerRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }, 100);
    }
    // Auto-scroll to quiz 2 when it appears
    if (decodedChapterName === 'Roman Numerals' && chapterSection === 'content' && currentTime >= 30 && !quiz2Answer && quiz2ContainerRef.current) {
      setTimeout(() => {
        quiz2ContainerRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }, 100);
    }
    // Auto-scroll to quiz 3 when it appears
    if (decodedChapterName === 'Roman Numerals' && chapterSection === 'content' && currentTime >= 62 && !quiz3Answer && quiz3ContainerRef.current) {
      setTimeout(() => {
        quiz3ContainerRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }, 100);
    }
  }, [currentTime, quizAnswer, quiz2Answer, quiz3Answer, decodedChapterName, chapterSection]);

  const getCurrentTranscript = () => {
    return transcript.find(item => currentTime >= item.start && currentTime < item.end);
  };

  const currentTranscript = getCurrentTranscript();

  const handlePrevImage = () => {
    setCurrentImageIndex((prev) => (prev > 0 ? prev - 1 : content.images.length - 1));
  };

  const handleNextImage = () => {
    setCurrentImageIndex((prev) => (prev < content.images.length - 1 ? prev + 1 : 0));
  };

  const handleQuizAnswer = (answer) => {
    setQuizAnswer(answer);
    setShowExplanation(true);
    
    // If correct answer, scroll to video and resume after brief explanation
    if (answer === 'X') {
      // Hide explanation after 2 seconds
      setTimeout(() => {
        setShowExplanation(false);
      }, 2000);
      
      // Scroll to video
      setTimeout(() => {
        videoContainerRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 2500);
      
      // Resume video
      setTimeout(() => {
        if (videoRef.current) {
          videoRef.current.play();
          hasQuizPausedRef.current = false;
        }
      }, 3000);
    }
  };

  const handleQuiz2Answer = (answer) => {
    setQuiz2Answer(answer);
    setShowQuiz2Explanation(true);
    
    // If correct answer (option 4: 1= I , 5 = V , 10 = X)
    if (answer === '4') {
      // Hide explanation after 2 seconds
      setTimeout(() => {
        setShowQuiz2Explanation(false);
      }, 2000);
      
      // Scroll to video
      setTimeout(() => {
        videoContainerRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 2500);
      
      // Resume video
      setTimeout(() => {
        if (videoRef.current) {
          videoRef.current.play();
          hasQuiz2PausedRef.current = false;
        }
      }, 3000);
    }
  };

  const handleQuiz3Answer = (answer) => {
    setQuiz3Answer(answer);
    setShowQuiz3Explanation(true);
    
    // If correct answer (option 4: 3)
    if (answer === '4') {
      // Hide explanation after 2 seconds
      setTimeout(() => {
        setShowQuiz3Explanation(false);
      }, 2000);
      
      // Scroll to video
      setTimeout(() => {
        videoContainerRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 2500);
      
      // Resume video
      setTimeout(() => {
        if (videoRef.current) {
          videoRef.current.play();
          hasQuiz3PausedRef.current = false;
        }
      }, 3000);
    }
  };

  return (
    <div className="chapter-layout">
      {/* Compact Navbar */}
      <nav className="chapter-navbar">
        <div className="chapter-navbar-logo">
          <img src="/VlogoNavbar.png" alt="Logo" />
        </div>
      </nav>

      {/* Chapter Title Bar - Same level as navbar */}
      <div className="chapter-title-bar">
        <h1 className="chapter-title">{decodedChapterName}</h1>
      </div>

      <div className="chapter-content-wrapper">
        {/* Sidebar */}
        <Sidebar 
          selectedSubject={selectedSubject} 
          setSelectedSubject={setSelectedSubject}
          selectedOption={selectedOption}
          setSelectedOption={setSelectedOption}
          selectedUnit={selectedUnit}
          setSelectedUnit={setSelectedUnit}
        />

        {/* Main Chapter Content */}
        <main className="chapter-main-content">
          <div className="chapter-content-grid">
            <div className="chapter-video-section">
              <div className="chapter-video-container" ref={videoContainerRef}>
                <video 
                  key={content.video}
                  ref={videoRef}
                  className="chapter-video"
                  controls
                  autoPlay={false}
                >
                  <source src={content.video} type="video/mp4" />
                  Your browser does not support the video tag.
                </video>
              </div>
              {chapterSection === 'assignment' ? (
                <div className="assignment-instructions">
                  <p className="assignment-title">
                    {currentTime >= 26 ? 'Answer the following questions' : assignmentTitle}
                  </p>
                  <p className="assignment-instruction">{currentTranscript ? currentTranscript.text : ''}</p>
                </div>
              ) : decodedChapterName === 'Roman Numerals' && chapterSection === 'content' && currentTime >= 16 && currentTime < 30 && !quizAnswer ? (
                <div className="quiz-container" ref={quizContainerRef}>
                  <p className="quiz-instruction">Please Answer The Following Question First To Continue Watching The Video</p>
                  <h3 className="quiz-question">Question 1: Which is The Roman Number From following?</h3>
                  <div className="quiz-options">
                    <button className="quiz-option" onClick={() => handleQuizAnswer('1')}>
                      Option 1: 1
                    </button>
                    <button className="quiz-option" onClick={() => handleQuizAnswer('X')}>
                      Option 2: X
                    </button>
                    <button className="quiz-option" onClick={() => handleQuizAnswer('3')}>
                      Option 3: 3
                    </button>
                    <button className="quiz-option" onClick={() => handleQuizAnswer('0')}>
                      Option 4: 0
                    </button>
                  </div>
                </div>
              ) : decodedChapterName === 'Roman Numerals' && chapterSection === 'content' && currentTime >= 30 && currentTime < 62 && !quiz2Answer ? (
                <div className="quiz-container" ref={quiz2ContainerRef}>
                  <p className="quiz-instruction">Please Answer The Following Question First To Continue Watching The Video</p>
                  <h3 className="quiz-question">Question 2: What Are the Correct Roman Numbers?</h3>
                  <div className="quiz-options">
                    <button className="quiz-option" onClick={() => handleQuiz2Answer('1')}>
                      Option 1: 1 = V , 5 = I , 10 = X
                    </button>
                    <button className="quiz-option" onClick={() => handleQuiz2Answer('2')}>
                      Option 2: 1 = I , 5 = X , 10 = V
                    </button>
                    <button className="quiz-option" onClick={() => handleQuiz2Answer('3')}>
                      Option 3: 1 = X , 5 = V , 10 = I
                    </button>
                    <button className="quiz-option" onClick={() => handleQuiz2Answer('4')}>
                      Option 4: 1 = I , 5 = V , 10 = X
                    </button>
                  </div>
                </div>
              ) : decodedChapterName === 'Roman Numerals' && chapterSection === 'content' && currentTime >= 62 && !quiz3Answer ? (
                <div className="quiz-container" ref={quiz3ContainerRef}>
                  <p className="quiz-instruction">Please Answer The Following Question First To Continue Watching The Video</p>
                  <h3 className="quiz-question">Question 3: What is The Value Of III?</h3>
                  <div className="quiz-options">
                    <button className="quiz-option" onClick={() => handleQuiz3Answer('1')}>
                      Option 1: 2
                    </button>
                    <button className="quiz-option" onClick={() => handleQuiz3Answer('2')}>
                      Option 2: 1
                    </button>
                    <button className="quiz-option" onClick={() => handleQuiz3Answer('3')}>
                      Option 3: 10
                    </button>
                    <button className="quiz-option" onClick={() => handleQuiz3Answer('4')}>
                      Option 4: 3
                    </button>
                  </div>
                </div>
              ) : showExplanation ? (
                <div className="quiz-explanation">
                  {quizAnswer === 'X' ? (
                    <>
                      <p className="correct-answer">✓ Correct!</p>
                      <p className="explanation-text">
                        X is a Roman numeral that represents the number 10. Roman numerals use letters from the Latin alphabet to represent numbers. The basic Roman numerals are I (1), V (5), X (10), L (50), C (100), D (500), and M (1000).
                      </p>
                    </>
                  ) : (
                    <>
                      <p className="wrong-answer">✗ Incorrect</p>
                      <p className="explanation-text">
                        The correct answer is X. Roman numerals use letters, not regular numbers. X is the Roman numeral for 10. The options 1, 3, and 0 are regular Arabic numerals, not Roman numerals.
                      </p>
                      <button className="retry-button" onClick={() => {
                        setQuizAnswer(null);
                        setShowExplanation(false);
                      }}>
                        Try Again
                      </button>
                    </>
                  )}
                </div>
              ) : showQuiz2Explanation ? (
                <div className="quiz-explanation">
                  {quiz2Answer === '4' ? (
                    <>
                      <p className="correct-answer">✓ Correct!</p>
                      <p className="explanation-text">
                        Perfect! The correct Roman numerals are: I = 1, V = 5, and X = 10. These are the three basic symbols you need to remember.
                      </p>
                    </>
                  ) : (
                    <>
                      <p className="wrong-answer">✗ Incorrect</p>
                      <p className="explanation-text">
                        The correct answer is Option 4: 1 = I, 5 = V, 10 = X. Remember: I represents 1, V represents 5, and X represents 10. These are the fundamental Roman numerals.
                      </p>
                      <button className="retry-button" onClick={() => {
                        setQuiz2Answer(null);
                        setShowQuiz2Explanation(false);
                      }}>
                        Try Again
                      </button>
                    </>
                  )}
                </div>
              ) : showQuiz3Explanation ? (
                <div className="quiz-explanation">
                  {quiz3Answer === '4' ? (
                    <>
                      <p className="correct-answer">✓ Correct!</p>
                      <p className="explanation-text">
                        Perfect! III = I + I + I = 1 + 1 + 1 = 3. When Roman numerals are repeated, you add their values together.
                      </p>
                    </>
                  ) : (
                    <>
                      <p className="wrong-answer">✗ Incorrect</p>
                      <p className="explanation-text">
                        The correct answer is 3. Remember: III means I + I + I. Since I = 1, then III = 1 + 1 + 1 = 3. When Roman numerals are repeated, you add their values.
                      </p>
                      <button className="retry-button" onClick={() => {
                        setQuiz3Answer(null);
                        setShowQuiz3Explanation(false);
                      }}>
                        Try Again
                      </button>
                    </>
                  )}
                </div>
              ) : isMathChapter && chapterSection === 'content' && currentTime >= 43 ? (
                <div className="rule-card">
                  <h3 className="rule-card-title">Rule 1: Adding by Repeating</h3>
                  <p className="rule-card-description">
                    If I or X is written two or three times, their sum total is the number they make.
                  </p>
                </div>
              ) : transcript.length > 0 && (
                <div className="chapter-transcript">
                  <div className="transcript-content">
                    {currentTranscript ? (
                      <p className="transcript-text">{currentTranscript.text}</p>
                    ) : (
                      <p className="transcript-placeholder">Transcript will appear here as the video plays...</p>
                    )}
                  </div>
                </div>
              )}
            </div>
            <div className="chapter-image-section">
              <div className="chapter-image-wrapper">
                <div className="chapter-image-container">
                  <img 
                    src={content.images[currentImageIndex]} 
                    alt={`Chapter Content ${currentImageIndex + 1}`} 
                    className="chapter-image" 
                  />
                  {chapterSection === 'assignment' && (
                    <div className="blackboard-words-overlay">
                      {blackboardContent.map((word, index) => (
                        <div key={index} className="word-item">{word}</div>
                      ))}
                    </div>
                  )}
                  {/* Math Clock Overlay - Show at 5 seconds, hide at 9 seconds */}
                  {isMathChapter && chapterSection === 'content' && currentTime >= 5 && currentTime < 9 && (
                    <div className="math-clock-overlay">
                      <img src="/clock.png" alt="Clock" className="clock-image" />
                    </div>
                  )}
                  {/* Math Text Overlay - First line at 9 seconds */}
                  {isMathChapter && chapterSection === 'content' && currentTime >= 9 && currentTime < 17 && (
                    <div className="math-text-overlay">
                      <p className="math-question-text">
                        So have you seen these symbols before?
                      </p>
                      {/* Second line appears at 11 seconds */}
                      {currentTime >= 11 && (
                        <p className="math-answer-text">
                          This Symbols Are Called <span className="highlight-text">Roman Numerals</span>
                        </p>
                      )}
                    </div>
                  )}
                  {/* Math Text Overlay - At 17 seconds */}
                  {isMathChapter && chapterSection === 'content' && currentTime >= 17 && currentTime < 23 && (
                    <div className="math-text-overlay">
                      <p className="math-answer-text">
                        The Three Basic Symbols
                      </p>
                      <p className="math-highlight-instruction">
                        <span className="highlight-text">Please Remember This Or Note It Down</span>
                      </p>
                    </div>
                  )}
                  {/* Math Text Overlay - At 23 seconds */}
                  {isMathChapter && chapterSection === 'content' && currentTime >= 23 && currentTime < 29 && (
                    <div className="math-text-overlay">
                      <div className="math-symbols-list">
                        <p className="highlight-text">I = 1</p>
                        <p className="highlight-text">V = 5</p>
                        <p className="highlight-text">X = 10</p>
                      </div>
                      <p className="math-answer-text" style={{ marginTop: '20px' }}>
                        This Much Simple Is It
                      </p>
                    </div>
                  )}
                  {/* Math Text Overlay - At 30 seconds */}
                  {isMathChapter && chapterSection === 'content' && currentTime >= 30 && currentTime < 43 && (
                    <div className="math-text-overlay">
                      <p className="math-rule-title">
                        <span className="highlight-red-text">Rule 1: Adding by Repeating</span>
                      </p>
                      <p className="math-rule-description">
                        If I or X is written two or three times, their sum total is the number they make.
                      </p>
                    </div>
                  )}
                  {/* Math Text Overlay - At 46 seconds - Example 1 */}
                  {isMathChapter && chapterSection === 'content' && currentTime >= 46 && currentTime < 52 && (
                    <div className="math-text-overlay">
                      <p className="math-example-title">
                        <span className="highlight-red-text">Example 1</span>
                      </p>
                      <p className="math-answer-text">
                        Remember This When We Write two I Side By Side Like II
                      </p>
                      <p className="math-answer-text">
                        <span className="highlight-text">it means I + I</span>
                      </p>
                      <p className="math-answer-text">
                        Where I = 1 Then What It is ?
                      </p>
                      <p className="math-answer-text">
                        It is 1 + 1 = 2
                      </p>
                    </div>
                  )}
                  {/* Math Text Overlay - At 52 seconds */}
                  {isMathChapter && chapterSection === 'content' && currentTime >= 52 && currentTime < 57 && (
                    <div className="math-text-overlay">
                      <p className="math-answer-text">
                        <span className="highlight-text">and What If III Will Be their ?</span>
                      </p>
                      <p className="math-answer-text">
                        It Will BE I + I + I
                      </p>
                      <p className="math-answer-text">
                        Soo our I is 1 Then 1 + 1 + 1 = 3
                      </p>
                    </div>
                  )}
                  {/* Math Text Overlay - At 57 seconds */}
                  {isMathChapter && chapterSection === 'content' && currentTime >= 57 && currentTime < 63 && (
                    <div className="math-text-overlay">
                      <p className="math-answer-text">
                        Now Same Rule Is For <span className="highlight-text">X</span>
                      </p>
                      <p className="math-answer-text">
                        And <span className="highlight-text">X = 10</span>
                      </p>
                      <p className="math-answer-text">
                        So XX Will Be X + X = 20
                      </p>
                      <p className="math-answer-text">
                        and XXX Will be X + X + X = 30
                      </p>
                    </div>
                  )}
                  {/* Math Text Overlay - At 63 seconds (1:03) */}
                  {isMathChapter && chapterSection === 'content' && currentTime >= 63 && currentTime < 75 && (
                    <div className="math-text-overlay">
                      <p className="math-answer-text" style={{ fontSize: '22px' }}>
                        But Their Is Very Important Limit
                      </p>
                      <p className="math-answer-text" style={{ fontSize: '22px' }}>
                        <span className="highlight-text">I and X is Only Repeated 3 Times</span>
                      </p>
                      <p className="math-answer-text" style={{ fontSize: '22px' }}>
                        III is Allowed XXX is Allowed
                      </p>
                      <p className="math-answer-text" style={{ fontSize: '22px' }}>
                        But IIII is Not Allowed and XXXX is Also Not Allowed
                      </p>
                      <p className="math-answer-text" style={{ marginTop: '15px', fontSize: '22px' }}>
                        And <span className="highlight-text">V Can Only Repeate At Once</span>
                      </p>
                    </div>
                  )}
                </div>
                {content.images.length > 1 && (
                  <div className="image-pagination">
                    <button className="pagination-btn prev-btn" onClick={handlePrevImage}>
                      <FaChevronLeft />
                    </button>
                    <span className="pagination-info">
                      {currentImageIndex + 1} / {content.images.length}
                    </span>
                    <button className="pagination-btn next-btn" onClick={handleNextImage}>
                      <FaChevronRight />
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

export default ChapterPage;
