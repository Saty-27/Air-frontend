import React, { useEffect, useRef } from 'react';

const VideoDebugTest = () => {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const handleLoadStart = () => console.log('Video load start');
    const handleCanPlay = () => console.log('Video can play');
    const handleError = () => console.log('Video error', video.error);
    const handleLoadedData = () => console.log('Video loaded data');

    video.addEventListener('loadstart', handleLoadStart);
    video.addEventListener('canplay', handleCanPlay);
    video.addEventListener('error', handleError);
    video.addEventListener('loadeddata', handleLoadedData);

    return () => {
      video.removeEventListener('loadstart', handleLoadStart);
      video.removeEventListener('canplay', handleCanPlay);
      video.removeEventListener('error', handleError);
      video.removeEventListener('loadeddata', handleLoadedData);
    };
  }, []);

  return (
    <div>
      <h1>Video Debug Test</h1>
      <video
        ref={videoRef}
        src="/AirvVIDEO.mp4"
        controls
        style={{ width: '800px', height: '500px' }}
      />
      <p>Check browser console for video events</p>
    </div>
  );
};

export default VideoDebugTest;