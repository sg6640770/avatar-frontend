let mediaRecorder: MediaRecorder | null = null;
let mediaStream: MediaStream | null = null;
let chunks: BlobPart[] = [];

/**
 * Start microphone recording
 */
export async function startRecording(): Promise<void> {
  mediaStream = await navigator.mediaDevices.getUserMedia({ audio: true });

  mediaRecorder = new MediaRecorder(mediaStream);
  chunks = [];

  mediaRecorder.ondataavailable = (e) => {
    if (e.data.size > 0) {
      chunks.push(e.data);
    }
  };

  mediaRecorder.start();
}

/**
 * Stop recording and return audio Blob
 */
export async function stopRecording(): Promise<Blob> {
  return new Promise((resolve, reject) => {
    if (!mediaRecorder || !mediaStream) {
      return reject(new Error("Recording not started"));
    }

    mediaRecorder.onstop = () => {
      mediaStream?.getTracks().forEach((track) => track.stop());

      const audioBlob = new Blob(chunks, {
        type: "audio/webm",
      });

      resolve(audioBlob);
    };

    mediaRecorder.stop();
  });
}
