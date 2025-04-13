import React from 'react';

const StandaloneRoomsPage: React.FC = () => {
  return (
    <div style={{ position: 'absolute', width: '100%', height: '100%', top: 0, left: 0 }}>
      <iframe 
        src="/rooms-standalone.html" 
        style={{ 
          width: '100%',
          height: '100%',
          border: 'none',
          display: 'block'
        }}
        title="Rooms & Suites"
        scrolling="yes"
        frameBorder="0"
        allowFullScreen
      />
    </div>
  );
};

export default StandaloneRoomsPage; 