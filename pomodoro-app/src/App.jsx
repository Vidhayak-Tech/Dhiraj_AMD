import { useState, useEffect } from 'react';

const MODES = {
  WORK: { id: 'work', label: 'Work', duration: 25 * 60 },
  SHORT_BREAK: { id: 'short-break', label: 'Short Break', duration: 5 * 60 },
  LONG_BREAK: { id: 'long-break', label: 'Long Break', duration: 15 * 60 }
};

function App() {
  const [currentMode, setCurrentMode] = useState(MODES.WORK);
  const [timeLeft, setTimeLeft] = useState(MODES.WORK.duration);
  const [isActive, setIsActive] = useState(false);

  useEffect(() => {
    let interval = null;
    
    if (isActive && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft(time => time - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      setIsActive(false);
      // Try to play a notification sound
      try {
        const audio = new Audio('https://assets.mixkit.co/active_storage/sfx/2869/2869-preview.mp3');
        audio.play().catch(e => console.log('Audio play failed', e));
      } catch (err) {
        console.error(err);
      }
    }
    
    return () => clearInterval(interval);
  }, [isActive, timeLeft]);

  const toggleTimer = () => setIsActive(!isActive);

  const resetTimer = () => {
    setIsActive(false);
    setTimeLeft(currentMode.duration);
  };

  const handleModeChange = (mode) => {
    setIsActive(false);
    setCurrentMode(mode);
    setTimeLeft(mode.duration);
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  // Dynamic background colors
  useEffect(() => {
    const root = document.documentElement;
    if (currentMode.id === 'work') {
      root.style.setProperty('--bg-color', '#fdf8f6'); // soft warm
    } else if (currentMode.id === 'short-break') {
      root.style.setProperty('--bg-color', '#f4fbf9'); // soft cool mint
    } else if (currentMode.id === 'long-break') {
      root.style.setProperty('--bg-color', '#f4f8fb'); // soft blue
    }
  }, [currentMode]);

  return (
    <div className={`app-container mode-${currentMode.id}`}>
      <h1>Pomodoro</h1>
      <p className="subtitle">Stay focused, stay calm.</p>

      <div className="mode-selector">
        {Object.values(MODES).map((mode) => (
          <button 
            key={mode.id}
            className={`mode-btn ${currentMode.id === mode.id ? 'active' : ''}`}
            onClick={() => handleModeChange(mode)}
          >
            {mode.label}
          </button>
        ))}
      </div>

      <div className="timer-container">
        <div className={`timer-circle ${currentMode.id}`}>
          <div className="time-text">
            {formatTime(timeLeft)}
          </div>
        </div>
      </div>

      <div className="controls">
        <button className="btn btn-primary" onClick={toggleTimer}>
          {isActive ? 'Pause' : 'Start'}
        </button>
        <button className="btn btn-secondary" onClick={resetTimer} title="Reset">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/>
            <path d="M3 3v5h5"/>
          </svg>
        </button>
      </div>
    </div>
  );
}

export default App;
