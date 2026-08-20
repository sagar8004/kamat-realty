"use client";

import React, { useEffect, useRef } from "react";
import Blueprint from "./Blueprint";

export default function ScrollHero() {
  const containerRef = useRef<HTMLSelectElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const currentImageIndexRef = useRef(1);
  const textsRef = useRef<(HTMLHeadingElement | null)[]>([]);

  const frameCount = 240;
  
  const currentFrame = (index: number) => {
    let num = index.toString().padStart(3, '0');
    return `/assets/ezgif-frame-${num}.jpg`;
  };

  useEffect(() => {
    // 1. Preload images
    if (imagesRef.current.length === 0) {
      for (let i = 1; i <= frameCount; i++) {
        const img = new Image();
        img.src = currentFrame(i);
        imagesRef.current[i] = img;
      }
    }

    const canvas = canvasRef.current;
    if (!canvas) return;
    const context = canvas.getContext("2d");
    if (!context) return;

    canvas.width = 1920;
    canvas.height = 1080;

    let animationFrameId: number;

    // Continuous render loop
    const renderLoop = () => {
      const img = imagesRef.current[currentImageIndexRef.current];
      if (img && img.complete && img.naturalWidth !== 0) {
        context.clearRect(0, 0, canvas.width, canvas.height);
        context.drawImage(img, 0, 0, canvas.width, canvas.height); 
      }
      animationFrameId = requestAnimationFrame(renderLoop);
    };
    renderLoop();

    const handleScroll = () => {
      const container = containerRef.current;
      if (!container) return;

      const rect = container.getBoundingClientRect();
      const viewportHeight = window.innerHeight;
      
      let scrollFraction = 0;
      
      if (rect.top <= 0) {
        const scrolledDistance = -rect.top;
        const totalScrollableDistance = rect.height - viewportHeight;
        
        scrollFraction = Math.max(0, Math.min(1, scrolledDistance / totalScrollableDistance));
      } else {
        scrollFraction = 0;
      }
      
      let frameIndex = Math.floor(scrollFraction * frameCount);
      if (frameIndex >= frameCount) frameIndex = frameCount - 1;
      if (frameIndex < 0) frameIndex = 0;
      
      currentImageIndexRef.current = frameIndex + 1;

      // Update text opacity and transform
      const ranges = [
        { start: 0, end: 0.33 },
        { start: 0.33, end: 0.66 },
        { start: 0.66, end: 1.0 }
      ];

      textsRef.current.forEach((el, i) => {
        if (!el) return;
        const range = ranges[i];
        if (scrollFraction >= range.start && scrollFraction < range.end) {
          const localProgress = (scrollFraction - range.start) / (range.end - range.start);
          let opacity = 1;
          let scale = 1;
          if (localProgress < 0.2) opacity = localProgress / 0.2;
          else if (localProgress > 0.8) opacity = (1 - localProgress) / 0.2;
          
          scale = 0.95 + (localProgress * 0.1);
          
          el.style.opacity = opacity.toString();
          el.style.transform = `scale(${scale}) translateY(0px)`;
          el.style.pointerEvents = 'auto';
          el.style.visibility = 'visible';
        } else {
          el.style.opacity = '0';
          el.style.transform = `scale(0.8) translateY(20px)`;
          el.style.pointerEvents = 'none';
          el.style.visibility = 'hidden';
        }
      });
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <section ref={containerRef} style={{ height: '400vh', position: 'relative', width: '100%', backgroundColor: '#0B0D10' }}>
      <div style={{ position: 'sticky', top: 0, height: '100vh', width: '100%', overflow: 'hidden', display: 'flex', alignItems: 'flex-end' }}>
        
        <canvas 
          ref={canvasRef} 
          style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              height: '100%',
              objectFit: 'cover'
          }} 
        />
        
        <div className="hero-frame" style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(11,13,16,0.15) 0%, rgba(11,13,16,0.7) 100%)' }}></div>
        <Blueprint cols={8} rows={4} style={{ zIndex: 2 }} />
        
        <div className="scroll-hero-content" style={{ position: 'relative', zIndex: 3, width: '100%', minHeight: '300px', display: 'flex', alignItems: 'center', paddingBottom: '100px' }}>
          
          <h1 ref={el => { textsRef.current[0] = el; }} style={{ position: 'absolute', left: 0, right: 0, margin: '0 auto', textAlign: 'center', bottom: '120px', maxWidth: '800px', transition: 'opacity 0.1s, transform 0.1s' }}>
            Building spaces<br/>that become part of<br/>Goa's landscape.
          </h1>
          
          <h1 ref={el => { textsRef.current[1] = el; }} style={{ position: 'absolute', left: 0, right: 0, margin: '0 auto', textAlign: 'center', bottom: '120px', maxWidth: '800px', opacity: 0, transition: 'opacity 0.1s, transform 0.1s' }}>
            Designing homes<br/>meant for living,<br/>not just staying.
          </h1>
          
          <h1 ref={el => { textsRef.current[2] = el; }} style={{ position: 'absolute', left: 0, right: 0, margin: '0 auto', textAlign: 'center', bottom: '120px', maxWidth: '800px', opacity: 0, transition: 'opacity 0.1s, transform 0.1s' }}>
            Crafting a legacy<br/>of trust and<br/>excellence.
          </h1>
          
          <div className="scroll-indicator" style={{ position: 'absolute', bottom: '40px', left: 0, right: 0, margin: '0 auto', display: 'flex', flexDirection: 'column', alignItems: 'center' }}><span>Scroll</span><span className="line"></span></div>
        </div>
      </div>
    </section>
  );
}
