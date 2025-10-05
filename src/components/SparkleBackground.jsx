import React, { useEffect, useRef } from 'react';

const SparkleBackground = () => {
  const sparkleContainerRef = useRef(null);

  useEffect(() => {
    const container = sparkleContainerRef.current;
    if (!container) return;

    const createSparkle = () => {
      const sparkle = document.createElement('div');
      sparkle.className = 'sparkle';
      sparkle.style.left = `${Math.random() * 100}%`;
      sparkle.style.top = `${Math.random() * 100}%`;
      sparkle.style.animationDelay = `${Math.random() * 3}s`;
      sparkle.style.animationDuration = `${2 + Math.random() * 3}s`;
      container.appendChild(sparkle);

      setTimeout(() => {
        sparkle.remove();
      }, 5000);
    };

    const intervalId = setInterval(createSparkle, 300);

    return () => clearInterval(intervalId);
  }, []);

  return <div ref={sparkleContainerRef} className="sparkle-bg"></div>;
};

export default SparkleBackground;