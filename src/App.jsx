import React, { useState, useEffect } from 'react';
import GameScreen from './components/GameScreen';
import SuspenseScreen from './components/SuspenseScreen';
import QuestionScreen from './components/QuestionScreen';
import VideoScreen from './components/VideoScreen';
import SuccessScreen from './components/SuccessScreen';

function App() {
  const [currentScreen, setCurrentScreen] = useState('game'); // game, suspense, question, video, success

  const handleGameYes = () => {
    setCurrentScreen('suspense');
  };

  useEffect(() => {
    if (currentScreen === 'suspense') {
      const timer = setTimeout(() => {
        setCurrentScreen('question');
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [currentScreen]);

  return (
    <>
      <div className="blob blob-1"></div>
      <div className="blob blob-2"></div>
      <div className="blob blob-3"></div>

      {currentScreen === 'game' && <GameScreen onYes={handleGameYes} />}
      {currentScreen === 'suspense' && <SuspenseScreen />}
      {currentScreen === 'question' && <QuestionScreen onNext={() => setCurrentScreen('video')} />}
      {currentScreen === 'video' && <VideoScreen onNext={() => setCurrentScreen('success')} />}
      {currentScreen === 'success' && <SuccessScreen />}
    </>
  );
}

export default App;
