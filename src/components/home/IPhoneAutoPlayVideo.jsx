import React, { useRef, useEffect } from 'react';

const IPhoneAutoPlayVideo = ({ videoSrc }) => {
  const videoRef = useRef(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    // Set iPhone-specific attributes programmatically
    video.muted = true;
    video.playsInline = true;
    video.loop = true;
    video.preload = 'auto';
    
    // Force iOS-specific attributes
    video.setAttribute('webkit-playsinline', 'true');
    video.setAttribute('playsinline', 'true');

    // 1. First attempt: Try immediate autoplay
    const playVideo = async () => {
      try {
        await video.play();
        console.log('iPhone: Autoplay successful');
      } catch (error) {
        console.log('iPhone: First autoplay attempt failed, waiting for interaction');
        
        // 2. Second attempt: Wait for page to settle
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

    // 3. Add global touch listener for iPhone (one-time interaction)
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
      }
    };
  }, [videoSrc]);

  return (
    <video
      ref={videoRef}
      src={`${api.RESOURCE}${videoSrc}`}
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
        borderRadius: "30px",
        objectFit: "cover",
      }}
    />
  );
};

export default IPhoneAutoPlayVideo;