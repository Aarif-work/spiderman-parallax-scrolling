import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const CinematicCanvas = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas.getContext('2d');
    
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const framesCount1 = 107;
    const framesCount2 = 106;
    const totalFrames = framesCount1 + framesCount2;

    const sequence = {
      frame: 1
    };

    const images = [];

    const getFramePath = (index) => {
      if (index <= framesCount1) {
        const paddedIndex = index.toString().padStart(3, '0');
        return `${import.meta.env.BASE_URL}fram1/ezgif-frame-${paddedIndex}.jpg`;
      } else {
        const adjustedIndex = index - framesCount1;
        const paddedIndex = adjustedIndex.toString().padStart(3, '0');
        return `${import.meta.env.BASE_URL}fram2/ezgif-frame-${paddedIndex}.jpg`;
      }
    };

    for (let i = 1; i <= totalFrames; i++) {
      const img = new Image();
      img.src = getFramePath(i);
      images.push(img);
    }

    const render = () => {
      const img = images[sequence.frame - 1];
      if (img && img.complete) {
        const scale = Math.max(canvas.width / img.width, canvas.height / img.height);
        const x = (canvas.width / 2) - (img.width / 2) * scale;
        const y = (canvas.height / 2) - (img.height / 2) * scale;
        
        context.clearRect(0, 0, canvas.width, canvas.height);
        context.drawImage(img, x, y, img.width * scale, img.height * scale);
      }
    };

    if (images[0]) {
      images[0].onload = render;
    }

    const tween = gsap.to(sequence, {
      frame: totalFrames - 1,
      snap: "frame",
      ease: "none",
      scrollTrigger: {
        trigger: ".cinematic-container",
        start: "top top",
        end: "+=6000", // 6000px of scrolling for the video
        scrub: 0.5,
        pin: true, // Pin the video section while scrubbing
      },
      onUpdate: render
    });

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      render();
    };
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      tween.kill();
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, []);

  return (
    <div className="canvas-wrapper">
      <canvas ref={canvasRef} />
    </div>
  );
};

export default CinematicCanvas;
