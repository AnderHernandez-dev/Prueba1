import { useState } from 'react';
import WelcomeCard from './components/WelcomeCard';
import SuccessView from './components/SuccessView';
import './App.css';

function App() {
  const [showSuccess, setShowSuccess] = useState(false);

  const handleNext = () => {
    setShowSuccess(true);
  };

  return (
    <div className="app">
      <div className={`view-container ${showSuccess ? 'success-active' : 'welcome-active'}`}>
        {!showSuccess && <WelcomeCard onNext={handleNext} />}
        {showSuccess && <SuccessView />}
      </div>
    </div>
  );
}

export default App;
