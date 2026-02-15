import { useLocalParticipant, VideoTrack } from "@livekit/components-react";

export default function CallUI() {
  const { cameraTrack } = useLocalParticipant();

  const toggleCamera = async () => {
    if (!cameraTrack) return;
    await cameraTrack.setEnabled(!cameraTrack.isEnabled);
  };

  return (
    <div className="relative w-full h-[300px] bg-black rounded">

      {cameraTrack?.isEnabled ? (
        <VideoTrack track={cameraTrack} className="w-full h-full" />
      ) : (
        <div className="text-white flex items-center justify-center h-full">
          Camera off
        </div>
      )}

      <button
        onClick={toggleCamera}
        className="absolute bottom-3 right-3 bg-white px-4 py-2 rounded"
      >
        Toggle Camera
      </button>

    </div>
  );
}
