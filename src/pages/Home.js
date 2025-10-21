import React, { useState, useEffect } from 'react';
import './Home.css';

const Home = () => {
  const linesData = [
    "HELLO.",
    "I AM SAKSHAM!"
  ];
  const [displayLines, setDisplayLines] = useState(["", ""]);
  const [currentLine, setCurrentLine] = useState(0);
  const [currentChar, setCurrentChar] = useState(0);
  const [showCursor, setShowCursor] = useState(true);
  const [animationDone, setAnimationDone] = useState(false);

  useEffect(() => {
    if (currentLine < linesData.length) {
      if (currentChar < linesData[currentLine].length) {
        const timer = setTimeout(() => {
          setDisplayLines(prev => {
            const newLines = [...prev];
            newLines[currentLine] += linesData[currentLine][currentChar];
            return newLines;
          });
          setCurrentChar(c => c + 1);
        }, 100);
        return () => clearTimeout(timer);
      } else {
        // Move to next line if available
        if (currentLine + 1 < linesData.length) {
          setTimeout(() => {
            setCurrentLine(l => l + 1);
            setCurrentChar(0);
          }, 400); // Short pause before next line
        } else {
          // Both lines done, cursor stays for 5s then disappears
          const cursorTimer = setTimeout(() => setShowCursor(false),setAnimationDone(true), 5000);
          return () => clearTimeout(cursorTimer);
        }
      }
    }
  }, [currentChar, currentLine, linesData.length, linesData]);

  return (
    <div className="home-page">
      <div className="home-container">
        <div className="upper-area">
          <div className="welcome-box">
            <div>
              <span className="typewriter-text">
                {displayLines[0]}
                {currentLine === 0 && showCursor && <span className="typewriter-cursor" />}
              </span>
            </div>
            <div>
              <span className="typewriter-text">
                {displayLines[1]}
                {currentLine === 1 && showCursor && <span className="typewriter-cursor" />}
                {/* After both lines, cursor stays at end of block for 5s */}
                {currentLine > 1 && showCursor && <span className="typewriter-cursor" />}
              </span>
                </div>
                {animationDone && (
                  <p className="about-me-paragraph">
                   Building AI-driven solutions to tackle real-world problems with innovation and vision. A student of BITS Pilani.
                  </p>
                )}
                </div>
          <div className="image-box">
            <img src="/linkdn.jpg" alt="LinkedIn" />
          </div>
        </div>
        <div className="lower-area">
          <div className="text-box">
            {/* Added a heading for clear separation */}
            <h2>About Me</h2> 
            
            {/* Broke the text into paragraphs and highlighted key skills */}
            <p>
              An Machine Learning Engineer passionate about building intelligent systems that connect data, models, and real-world applications. My work spans <strong>LLM inferencing</strong>, <strong>RAG pipelines</strong>, and <strong>LangChain frameworks</strong>, with a strong foundation in machine learning model design and understanding. 
            </p>
            <p>
              I love exploring cutting-edge AI research and translating those insights into practical solutions. I also work with robotics through <strong>ROS</strong>, where I designed and simulated autonomous systems into motion.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
