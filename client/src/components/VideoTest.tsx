import React, { useEffect, useRef } from "react";

const VideoTest = () => {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (video) {
      // Try to play the video after user interaction
      const playVideo = async () => {
        try {
          await video.play();
          console.log("Video is playing");
        } catch (error) {
          console.error("Error playing video:", error);
        }
      };

      // Play on first user interaction
      const handleFirstInteraction = () => {
        playVideo();
        window.removeEventListener('click', handleFirstInteraction);
        window.removeEventListener('touchstart', handleFirstInteraction);
      };

      window.addEventListener('click', handleFirstInteraction);
      window.addEventListener('touchstart', handleFirstInteraction);

      return () => {
        window.removeEventListener('click', handleFirstInteraction);
        window.removeEventListener('touchstart', handleFirstInteraction);
      };
    }
  }, []);

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-4">Video Test</h1>
      <video
        ref={videoRef}
        src="/AirvVIDEO.mp4"
        loop
        muted
        playsInline
        controls
        className="w-full max-w-2xl"
        onError={(e) => console.error("Video error:", e)}
        onPlay={() => console.log("Video playing")}
      />
      <p className="mt-4">
        Click anywhere on the page to try to play the video. If it doesn't play, check the browser console for errors.
      </p>
    </div>
  );
};

export default VideoTest;