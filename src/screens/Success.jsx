import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Success() {
  const navigate = useNavigate();
  const [fading, setFading] = useState(false);

  useEffect(() => {
    // Start fading out at 1.5s
    const fadeTimer = setTimeout(() => {
      setFading(true);
    }, 1500);

    // Navigate at 2.0s
    const navTimer = setTimeout(() => {
      navigate('/dashboard');
    }, 2000);

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(navTimer);
    };
  }, [navigate]);

  return (
    <div className={`page-container fade-in`} style={{ 
      alignItems: 'center', 
      justifyContent: 'center',
      opacity: fading ? 0 : 1,
      transition: 'opacity 0.5s ease'
    }}>
      
      <div style={{ position: 'relative', width: '100px', height: '100px', marginBottom: '30px' }}>
        <svg viewBox="0 0 100 100" style={{ transform: 'rotate(-90deg)', width: '100%', height: '100%' }}>
          {/* Background circle */}
          <circle 
            cx="50" cy="50" r="45" 
            fill="none" 
            stroke="var(--glass-bg-hover)" 
            strokeWidth="8" 
          />
          {/* Animated progress circle */}
          <circle 
            cx="50" cy="50" r="45" 
            fill="none" 
            stroke="var(--accent-cyan)" 
            strokeWidth="8" 
            strokeDasharray="283"
            strokeDashoffset="283"
            strokeLinecap="round"
            style={{
              animation: 'progress 2s ease-out forwards',
              filter: 'drop-shadow(0 0 10px rgba(0, 242, 255, 0.6))'
            }}
          />
        </svg>
        <style>{`
          @keyframes progress {
            to { stroke-dashoffset: 0; }
          }
        `}</style>
      </div>

      <h2 style={{ 
        fontSize: '1.5rem', 
        fontWeight: '600', 
        textAlign: 'center',
        background: 'linear-gradient(to right, #FFFFFF, var(--accent-cyan))',
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent'
      }}>
        Thank You!
      </h2>
      <p style={{ 
        color: 'var(--text-secondary)', 
        marginTop: '10px', 
        textAlign: 'center',
        maxWidth: '250px',
        lineHeight: '1.5'
      }}>
        Your Quickie propulsion is ready.
      </p>

    </div>
  );
}
