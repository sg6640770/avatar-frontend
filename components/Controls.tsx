type ControlsProps = {
  recording: boolean;
  onStart: () => void;
  onStop: () => void;
  onEnd: () => void;
  disabled?: boolean;
};

export default function Controls({
  recording,
  onStart,
  onStop,
  onEnd,
  disabled,
}: ControlsProps) {
  return (
    <div className="flex gap-4">
      {!recording ? (
        <button
          onClick={onStart}
   
          className="bg-green-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-700 disabled:opacity-50"
        >
          🎙 Speak
        </button>
      ) : (
        <button
          onClick={onStop}
          
          className="bg-yellow-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-yellow-700 disabled:opacity-50"
        >
          ⏹ Stop
        </button>
      )}

      <button
        onClick={onEnd}
        className="bg-red-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-red-700"
      >
        ⛔ End Session
      </button>
    </div>
  );
}
