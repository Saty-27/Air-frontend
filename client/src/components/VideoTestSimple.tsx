import React, { useRef } from "react";

const VideoTestSimple = () => {
  const videoRef = useRef<HTMLVideoElement>(null);

  const handleVideoError = (e: React.SyntheticEvent<HTMLVideoElement, Event>) => {
    console.error("Video failed to load:", e);
  };

  const handleVideoPlay = () => {
    console.log("Video is playing");
  };

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-4">Simple Video Test</h1>
      <video
        ref={videoRef}
        src="/AirvVIDEO.mp4"
        autoPlay
        loop
        muted
        playsInline
        controls
        className="w-full max-w-2xl"
        onError={handleVideoError}
        onPlay={handleVideoPlay}
      />
      <p className="mt-4">
        If you can see this text but not the video, there may be an issue with the video file.
      </p>
    </div>
  );
};

export default VideoTestSimple;