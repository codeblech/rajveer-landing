import { Routes, Route, useLocation } from 'react-router-dom';
import { useState, useEffect } from 'react';
import App from '../App';
import ModelPage from '../pages/ModelPage';

const AnimatedRoutes = () => {
  const location = useLocation();
  const [displayLocation, setDisplayLocation] = useState(location);
  const [transitionStage, setTransitionStage] = useState<'fade-in' | 'fade-out'>('fade-in');

  useEffect(() => {
    if (location.pathname !== displayLocation.pathname) {
      setTransitionStage('fade-out');
    }
  }, [location, displayLocation]);

  const onAnimationEnd = () => {
    if (transitionStage === 'fade-out') {
      setDisplayLocation(location);
      setTransitionStage('fade-in');
    }
  };

  return (
    <div
      className={`w-full h-full ${
        transitionStage === 'fade-out'
          ? 'animate-blur-out'
          : 'animate-blur-in'
      }`}
      onAnimationEnd={onAnimationEnd}
    >
      <Routes location={displayLocation}>
        <Route path="/" element={<App />} />
        <Route path="/model" element={<ModelPage />} />
      </Routes>
    </div>
  );
};

export default AnimatedRoutes;
