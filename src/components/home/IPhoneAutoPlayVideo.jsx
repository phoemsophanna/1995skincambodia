import React, { useRef, useEffect } from 'react';

const IPhoneAutoPlayVideo = ({ videoSrc, borderRadius }) => {
  const videoRef = useRef(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    video.muted = true;
    video.playsInline = true;
    video.loop = true;
    video.preload = 'auto';
    
    video.setAttribute('webkit-playsinline', 'true');
    video.setAttribute('playsinline', 'true');

    const playVideo = async () => {
      try {
        await video.play();
        console.log('iPhone: Autoplay successful');
      } catch (error) {
        console.log('iPhone: First autoplay attempt failed, waiting for interaction');
        
        setTimeout(async () => {
          try {
            await video.play();
            console.log('iPhone: Delayed autoplay successful');
          } catch (error) {
            console.log('iPhone: All autoplay attempts failed');
          }
        }, 300);
      }
    };

    playVideo();

    const handleFirstTouch = async () => {
      if (video.paused) {
        try {
          await video.play();
        } catch (error) {
          // Ignore errors
        }
      }
      document.removeEventListener('touchstart', handleFirstTouch);
    };

    document.addEventListener('touchstart', handleFirstTouch);

    return () => {
      document.removeEventListener('touchstart', handleFirstTouch);
      if (video) {
        video.pause();
        setTimeout(() => {
          handleFirstTouch();
        }, 1000);
      }
    };
  }, [videoSrc]);

  return (
    <video
      ref={videoRef}
      src={`${videoSrc}`}
      autoPlay
      muted
      playsInline
      loop
      preload="auto"
      controls={false}
      className="video-hover-mobile"
      // Silent error handling for all interactions
      onClick={(e) => e.target.play().catch(() => {})}
      onTouchStart={(e) => e.target.play().catch(() => {})}
      onLoadedMetadata={(e) => {
        // One more attempt when metadata loads
        const playPromise = e.target.play();
        if (playPromise !== undefined) {
          playPromise.catch(() => {});
        }
      }}
      style={{
        width: "100%",
        height: "370.97px",
        borderRadius: borderRadius,
        objectFit: "cover",
      }}
    />
  );
};

export default IPhoneAutoPlayVideo;