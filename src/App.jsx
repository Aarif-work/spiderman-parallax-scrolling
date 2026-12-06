import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import CinematicCanvas from './components/CinematicCanvas';

gsap.registerPlugin(ScrollTrigger);

function App() {
  const text1Ref = useRef(null);
  const text2Ref = useRef(null);
  const text3Ref = useRef(null);
  
  useEffect(() => {
    // text1 for early part of fram1
    gsap.fromTo(text1Ref.current,
      { opacity: 1, y: 0 },
      {
        opacity: 0,
        y: -50,
        scrollTrigger: {
          trigger: '.cinematic-container',
          start: 'top top',
          end: '+=1000',
          scrub: true,
        }
      }
    );

    // text2 for later part of fram1
    gsap.fromTo(text2Ref.current,
      { opacity: 0, y: 50 },
      {
        opacity: 1,
        y: 0,
        scrollTrigger: {
          trigger: '.cinematic-container',
          start: '+=1500',
          end: '+=2000',
          scrub: true,
        }
      }
    );
    
    gsap.to(text2Ref.current, {
      opacity: 0,
      y: -50,
      scrollTrigger: {
        trigger: '.cinematic-container',
        start: '+=2500',
        end: '+=3000',
        scrub: true,
      }
    });

    // text3 for fram2
    gsap.fromTo(text3Ref.current,
      { opacity: 0, y: 50 },
      {
        opacity: 1,
        y: 0,
        scrollTrigger: {
          trigger: '.cinematic-container',
          start: '+=3500',
          end: '+=4000',
          scrub: true,
        }
      }
    );
    
    gsap.to(text3Ref.current, {
      opacity: 0,
      y: -50,
      scrollTrigger: {
        trigger: '.cinematic-container',
        start: '+=5000',
        end: '+=5500',
        scrub: true,
      }
    });

  }, []);

  return (
    <>
      <div className="cinematic-container">
        <CinematicCanvas />
        
        <div className="content-overlay" ref={text1Ref}>
          <h1>A Cinematic Journey</h1>
          <p>Scroll down to experience the seamless blend of motion and storytelling.</p>
        </div>
        
        <div className="content-overlay" ref={text2Ref} style={{ opacity: 0 }}>
          <h1>Immersive Reality</h1>
          <p>Driven by HTML5 Canvas and GSAP ScrollTrigger for unparalleled performance.</p>
        </div>

        <div className="content-overlay" ref={text3Ref} style={{ opacity: 0 }}>
          <h1>Unstoppable Action</h1>
          <p>Experience the thrill of the second sequence as the story unfolds.</p>
        </div>
      </div>

      <div className="final-section">
        <div className="final-image">
          <img src={`${import.meta.env.BASE_URL}final_shot.jpg`} alt="Final Shot" />
        </div>
        <div className="final-text">
          <h1>The Final Stand</h1>
          <p>Every journey has its climax. This cinematic experience showcases the raw power and motion of our hero, blending cutting-edge web technologies with a visionary art direction.</p>
          <p>By leveraging HTML5 Canvas and advanced scroll animations, we've broken the boundaries of traditional web design, delivering an Awwwards-winning immersive reality straight to your browser.</p>
        </div>
      </div>
    </>
  );
}

export default App;
