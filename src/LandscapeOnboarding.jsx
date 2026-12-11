import { useState, useEffect } from 'react';
import './LandscapeOnboarding.css';

const LandscapeOnboarding = () => {
  const [isPortrait, setIsPortrait] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [isDismissed, setIsDismissed] = useState(false);

  useEffect(() => {
    const checkOrientation = () => {
      const portrait = window.matchMedia('(orientation: portrait)').matches;
      const mobile = window.matchMedia('(max-width: 768px)').matches;
      
      setIsPortrait(portrait);
      setIsMobile(mobile);
    };

    // Initial check
    checkOrientation();

    // Listen for orientation changes
    window.addEventListener('resize', checkOrientation);
    window.addEventListener('orientationchange', checkOrientation);

    return () => {
      window.removeEventListener('resize', checkOrientation);
      window.removeEventListener('orientationchange', checkOrientation);
    };
  }, []);

  const handleDismiss = () => {
    setIsDismissed(true);
  };

  // Show onboarding only on mobile portrait, not dismissed
  const shouldShow = isMobile && isPortrait && !isDismissed;

  if (!shouldShow) return null;

  return (
    <div className="landscape-onboarding">
      <div className="onboarding-content">
        <button 
          className="onboarding-close" 
          onClick={handleDismiss}
          aria-label="Tutup"
        >
          ×
        </button>
        
        <div className="rotate-icon">
          <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="3" y="6" width="12" height="18" rx="2" stroke="currentColor" strokeWidth="2"/>
            <path d="M17 10L21 14L17 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M9 3L13 3" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
          </svg>
        </div>
        
        <h3>Nikmati tampilan yang lebih leluasa.</h3>
        <p>
          Putar perangkat Anda ke posisi landscape untuk mendapatkan 
          pengalaman membaca presentasi yang lebih nyaman.
        </p>
      </div>
    </div>
  );
};

export default LandscapeOnboarding;
