import React, { useRef, useEffect } from 'react';

const IPhoneVideoSlider = ({ videoSrc, isActive }) => {
  const videoRef = useRef(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !videoSrc) return;

    // Set iPhone requirements
    video.muted = true;
    video.playsInline = true;
    video.setAttribute('webkit-playsinline', 'true');

    // Play or pause based on isActive
    const handlePlayback = async () => {
      if (isActive) {
        try {
          await video.play();
        } catch (error) {
          // Autoplay blocked - will retry
          setTimeout(() => {
            if (isActive && video.paused) {
              video.play().catch(() => {});
            }
          }, 300);
        }
      } else {
        if (!video.paused) {
          video.pause();
        }
      }
    };

    handlePlayback();
  }, [isActive, videoSrc]); // Re-run when isActive changes

  return (
    <video
      ref={videoRef}
      src={`${videoSrc}`}
      muted
      playsInline
      loop
      preload="auto"
      style={{
        width: '100%',
        height: 'auto',
        display: 'block'
      }}
    />
  );
};

export default IPhoneVideoSlider;