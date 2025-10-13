import { useEffect } from 'react';

const MobileOptimizer = () => {
  useEffect(() => {
    const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
    
    if (isMobile) {
      
      document.body.classList.add('mobile-device');
      
      const canvases = document.querySelectorAll('canvas');
      canvases.forEach(canvas => {
        const ctx = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
        if (ctx) {
          canvas.style.imageRendering = 'pixelated';
        }
      });
    }
  }, []);

  return null;
};

export default MobileOptimizer;