import React, { useState, useEffect } from 'react';

const DustParticles = () => {
  const [particles, setParticles] = useState([]);

  useEffect(() => {
    const handleMouseMove = (event) => {
      const size = Math.random() * 5 + 2; // Size between 2 and 7
      const opacity = Math.random() * 0.5 + 0.5; // Opacity between 0.5 and 1
      const duration = Math.random() * 3 + 2; // Duration between 2 and 5 seconds
      const color = `hsl(${Math.random() * 360}, 100%, 50%)`; // Random color
      const shape = Math.random() > 0.5 ? 'circle' : 'square'; // Random shape
      const rotate = Math.random() * 360; // Random rotation degree

      const newParticle = {
        left: event.clientX,
        top: event.clientY,
        size,
        opacity,
        duration,
        color,
        shape,
        rotate,
        key: Math.random()
      };
      setParticles(prevParticles => [newParticle, ...prevParticles].slice(0, 100));
    };

    window.addEventListener('mousemove', handleMouseMove);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return (
    <div>
      {particles.map(particle => (
        <div
          className="particle"
          key={particle.key}
          style={{
            left: `${particle.left}px`,
            top: `${particle.top}px`,
            width: `${particle.size}px`,
            height: `${particle.size}px`,
            opacity: particle.opacity,
            backgroundColor: particle.color,
            borderRadius: particle.shape === 'circle' ? '50%' : '0',
            transform: `rotate(${particle.rotate}deg)`,
            position: 'absolute',
            animation: `move ${particle.duration}s linear`
          }}
        />
      ))}
    </div>
  );
};

export default DustParticles;
