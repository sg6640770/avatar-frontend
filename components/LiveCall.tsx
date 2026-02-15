"use client";

import { useEffect, useRef, useState } from "react";
import {
  LiveKitRoom,
  useLocalParticipant,
} from "@livekit/components-react";

type Props = {
  token: string;
  url: string;
};

function CameraView() {
  const { localParticipant, cameraTrack } = useLocalParticipant();
  const videoRef = useRef<HTMLVideoElement>(null);
  const [enabled, setEnabled] = useState(true);

  // Attach track whenever it changes
  useEffect(() => {
    if (!videoRef.current || !cameraTrack?.videoTrack) return;

    const track = cameraTrack.videoTrack;

    track.attach(videoRef.current);

    return () => {
      track.detach(videoRef.current!);
    };
  }, [cameraTrack]);

  const toggleCamera = async () => {
    if (!localParticipant) return;

    const next = !enabled;
    await localParticipant.setCameraEnabled(next);
    setEnabled(next);
  };

  return (
    <div className="relative w-full h-full bg-black rounded-lg overflow-hidden">


      
      {/* ✅ VIDEO IS ALWAYS MOUNTED */}
      <video
        ref={videoRef}
        autoPlay
        playsInline
        muted
        className={`w-full h-full object-cover ${
          enabled ? "block" : "hidden"
        }`}
      />

      {/* Overlay when camera off */}
      {!enabled && (
        <div className="absolute inset-0 flex items-center justify-center text-white bg-black">
          Camera off
        </div>
      )}

      <button
        onClick={toggleCamera}
        className="absolute bottom-3 right-3 bg-white text-black px-4 py-2 rounded-md shadow"
      >
        {enabled ? "Turn Camera Off" : "Turn Camera On"}
      </button>
    </div>
  );
}

export default function LiveCall({ token, url }: Props) {
  return (
    <LiveKitRoom
      token={token}
      serverUrl={url}
      connect
      video
      audio={false}
      className="h-full"
    >
      <CameraView />
    </LiveKitRoom>
  );
}
