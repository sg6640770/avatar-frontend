"use client";

import {
  useLocalParticipant,
  ParticipantTile,
} from "@livekit/components-react";
import { Track } from "livekit-client";

export default function CallUI() {
  const { localParticipant, cameraTrack } = useLocalParticipant();

  const toggleCamera = async () => {
    if (!localParticipant) return;
    await localParticipant.setCameraEnabled(!localParticipant.isCameraEnabled);
  };

  return (
    <div className="relative w-full h-[300px] bg-black rounded overflow-hidden">
      {localParticipant.isCameraEnabled && cameraTrack?.track ? (
        <ParticipantTile
          trackRef={{
            participant: localParticipant,
            source: Track.Source.Camera,
            publication: cameraTrack,
          }}
          className="w-full h-full"
        />
      ) : (
        <div className="text-white flex items-center justify-center h-full bg-gray-900">
          <div className="text-center">
            <div className="mb-2 text-4xl">📷</div>
            <p>Camera is off</p>
          </div>
        </div>
      )}

      <button
        onClick={toggleCamera}
        className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-white hover:bg-gray-100 text-black font-semibold px-6 py-2 rounded-full shadow-lg transition-colors z-10"
      >
        {localParticipant.isCameraEnabled ? "Turn Camera Off" : "Turn Camera On"}
      </button>
    </div>
  );
}