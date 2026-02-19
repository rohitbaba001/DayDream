import { useParams, useNavigate } from 'react-router-dom';
import { useState, useRef, useEffect } from 'react';
import Sidebar from '../components/Sidebar';
import './ChapterPage.css';

function ChapterPage() {
  const { chapterName } = useParams();
  const navigate = useNavigate();
  const [selectedSubject, setSelectedSubject] = useState('English');
  const [selectedOption, setSelectedOption] = useState('Content');
  const [selectedUnit, setSelectedUnit] = useState('Unit One');
  const [currentTime, setCurrentTime] = useState(0);
  const videoRef = useRef(null);

  const transcript = [
    { start: 0, end: 20, text: "नमस्कार आणि स्वागत आहे. आज आपण 'What a Bird Thought' ही कविता समजून घेणार आहोत." },
    { start: 20, end: 40, text: "ही महाराष्ट्र राज्य मंडळाच्या इयत्ता पाचवीच्या इंग्रजीच्या पाठ्यपुस्तकातून घेतली आहे. चला तर मग, एका लहान पक्षाच्या नजरेतून हे विशाल जग कसं दिसतं, हे पाहूया." },
    { start: 40, end: 60, text: "तर सुरुवातच एका प्रश्नाने करूया. कधी विचार केलाय की एका नुकत्याच जन्मलेल्या छोट्याशा पक्षाच्या पिल्लासाठी जग म्हणजे नेमकं काय असेल?" },
    { start: 60, end: 80, text: "ही कविता आपल्याला बरोबर त्याच्या नजरेतून जगाची एक सुंदर सफर घडवून आणते. चला तर मग या प्रवासाला सुरुवात करूया." },
    { start: 80, end: 100, text: "आपण पक्षाच्या आयुष्याच्या अगदी पहिल्या टप्प्यापासून सुरुवात करणार आहोत, जिथे त्याचं जग खरंच खूप लहान आणि अगदी मर्यादित होतं." },
    { start: 100, end: 120, text: "कवितेच्या सुरुवातीलाच पक्षी आपल्याला त्याच्या पहिल्या घराविषयी सांगतोय. तो म्हणतो, \"I lived first in a little house, and lived there very well.\"" },
    { start: 120, end: 140, text: "\"The world to me was small and round, and made of pale-blue shell.\" ऐका, किती निरागस कल्पना आहे ही!" },
    { start: 140, end: 160, text: "म्हणजे बघा, त्याचं पहिलं घर म्हणजे काय, तर ते फिकट निळ्या रंगाचं अंडं. त्याला वाटत होतं की त्याचं जग फक्त एवढंच आहे." },
    { start: 160, end: 180, text: "बरं, आता पक्षी अंड्यातून बाहेर आलाय आणि साहजिकच त्याचं जग थोडं बदललंय. तो पुढे म्हणतो, \"I lived next in a little nest, nor needed any other.\"" },
    { start: 180, end: 200, text: "\"I thought the world was made of straw, and covered by my mother.\" त्याच्या जगाची व्याख्या आता बदलू लागली आहे." },
    { start: 200, end: 220, text: "आता खरी गंमत बघा, पक्षाचं जग थोडं मोठं झालंय. अंड्याच्या कडक कवचाऐवजी त्याला आता काय वाटतंय? की जग मऊ गवताचं बनलेलं आहे." },
    { start: 220, end: 240, text: "आणि सगळ्यात महत्त्वाचं म्हणजे, त्याच्यावर आईच्या पंखांची माया आहे. तो म्हणतो, \"One day I fluttered from the nest, to see what I could find.\"" },
    { start: 240, end: 260, text: "\"I said, 'The world is made of leaves; I have been very blind.'\" त्याला एक पूर्णपणे नवीन जग दिसतं आणि जणू काही साक्षात्कारच होतो." },
    { start: 260, end: 280, text: "त्या पिल्लाने जेव्हा घरट्यातून बाहेर डोकावून पाहिलं ना, तेव्हा त्याला पहिल्यांदा झाडाची हिरवीगार पानं दिसली. आणि शेवटी, तो अजून उंच उडतो." },
    { start: 280, end: 300, text: "झाडाच्याही पलीकडे. \"At last I flew beyond the tree, and saw the sky so blue; now how the world is really made, I cannot tell, can you?\"" },
    { start: 300, end: 324, text: "या एका उडीनंतर जगाबद्दलचा त्याचा दृष्टिकोन पूर्णपणे बदलून जातो. यमक जुळणाऱ्या शब्दांच्या काही जोड्या: Well-Shell, Other-Mother, Find-Blind." }
  ];

  useEffect(() => {
    const video = videoRef.current;
    if (video) {
      const handleTimeUpdate = () => {
        setCurrentTime(Math.floor(video.currentTime));
      };
      const handleLoadedMetadata = () => {
        console.log('Video loaded');
      };
      video.addEventListener('timeupdate', handleTimeUpdate);
      video.addEventListener('loadedmetadata', handleLoadedMetadata);
      return () => {
        video.removeEventListener('timeupdate', handleTimeUpdate);
        video.removeEventListener('loadedmetadata', handleLoadedMetadata);
      };
    }
  }, []);

  const getCurrentTranscript = () => {
    return transcript.find(item => currentTime >= item.start && currentTime < item.end);
  };

  const currentTranscript = getCurrentTranscript();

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
        <h1 className="chapter-title">{decodeURIComponent(chapterName)}</h1>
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
              <div className="chapter-video-container">
                <video 
                  ref={videoRef}
                  className="chapter-video"
                  controls
                  autoPlay={false}
                >
                  <source src="/video1.mp4" type="video/mp4" />
                  Your browser does not support the video tag.
                </video>
              </div>
              <div className="chapter-transcript">
                <div className="transcript-content">
                  {currentTranscript ? (
                    <p className="transcript-text">{currentTranscript.text}</p>
                  ) : (
                    <p className="transcript-placeholder">Transcript will appear here as the video plays...</p>
                  )}
                </div>
              </div>
            </div>
            <div className="chapter-image-container">
              <img src="/E1poem.png" alt="Chapter Content" className="chapter-image" />
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

export default ChapterPage;
