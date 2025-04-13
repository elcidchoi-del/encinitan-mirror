import React, { useEffect } from 'react';

interface SimplerAmbientBackgroundProps {
  className?: string;
}

const SimplerAmbientBackground: React.FC<SimplerAmbientBackgroundProps> = ({ className = '' }) => {
  useEffect(() => {
    // Add keyframe animations to the document when component mounts
    const style = document.createElement('style');
    style.innerHTML = `
      @keyframes float-0 {
        0%, 100% { transform: translate(0, 0); }
        25% { transform: translate(100px, 50px); }
        50% { transform: translate(50px, 100px); }
        75% { transform: translate(-50px, 70px); }
      }
      @keyframes float-1 {
        0%, 100% { transform: translate(0, 0); }
        25% { transform: translate(-70px, 40px); }
        50% { transform: translate(-40px, -80px); }
        75% { transform: translate(80px, -40px); }
      }
      @keyframes float-2 {
        0%, 100% { transform: translate(0, 0); }
        25% { transform: translate(50px, -50px); }
        50% { transform: translate(-60px, -30px); }
        75% { transform: translate(-30px, 80px); }
      }
    `;
    document.head.appendChild(style);

    return () => {
      // Clean up when component unmounts
      document.head.removeChild(style);
    };
  }, []);

  return (
    <div className={`fixed inset-0 -z-10 pointer-events-none ${className}`} style={{ background: '#F6F3EF' }}>
      <div className="absolute inset-0 overflow-hidden">
        {/* Generate 20 floating bubbles with CSS animations */}
        {Array.from({ length: 20 }).map((_, i) => (
          <div 
            key={i}
            className="absolute rounded-full opacity-30"
            style={{
              backgroundColor: `rgba(103, 142, 158, ${0.2 + Math.random() * 0.2})`,
              width: `${30 + Math.random() * 60}px`,
              height: `${30 + Math.random() * 60}px`,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animation: `float-${i % 3} ${15 + Math.random() * 20}s infinite ease-in-out`,
              animationDelay: `${Math.random() * 10}s`,
            }}
          />
        ))}
      </div>

      {/* Debug text */}
      <div className="absolute inset-0 flex items-center justify-center text-lg font-bold text-blue-500">
        <p>Simple Ambient Background is active</p>
      </div>
    </div>
  );
};

export default SimplerAmbientBackground; 