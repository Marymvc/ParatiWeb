import { useRef, useEffect, useState } from 'react';
import './ScrollVideoClean.css';

const ScrollVideoClean = () => {
  const videoRef = useRef(null);
  const [duration, setDuration] = useState(0);
  const lastScrollRef = useRef(0);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const handleLoaded = () => {
      setDuration(video.duration);
      video.play().catch(e => console.log("Autoplay bloqueado:", e));
    };

    video.addEventListener('loadedmetadata', handleLoaded);
    return () => video.removeEventListener('loadedmetadata', handleLoaded);
  }, []);

  useEffect(() => {
    if (!duration) return;

    const handleScroll = () => {
      const currentScroll = window.pageYOffset || document.documentElement.scrollTop;
      const scrollPercent = (currentScroll / (document.documentElement.scrollHeight - window.innerHeight)) * 100;
      const targetTime = (scrollPercent / 100) * duration;
      
      if (videoRef.current) {
        videoRef.current.currentTime = Math.max(0, Math.min(targetTime, duration));
      }
      
      lastScrollRef.current = currentScroll;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [duration]);

  return (
    <section className="clean-video-container">
      <video
        ref={videoRef}
        className="background-video"
        preload="auto"
        muted
        playsInline
        loop
      >
        <source src="/videos/hero-video.mp4" type="video/mp4" />
      </video>
    </section>
  );
};

export default ScrollVideoClean;