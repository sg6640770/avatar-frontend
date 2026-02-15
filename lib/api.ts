const API_BASE = process.env.NEXT_PUBLIC_API_BASE as string;

export type AudioResponse = {
  humanText: string;
  aiText: string;
  audioUrl?: string;
  sessionId?: string;
};

export async function sendAudio(
  audio: Blob,
  sessionId?: string
): Promise<AudioResponse> {
  if (!API_BASE) {
    throw new Error("NEXT_PUBLIC_API_BASE is not defined");
  }

  const formData = new FormData();
  formData.append("audio", audio);

  if (sessionId) {
    formData.append("sessionId", sessionId);
  }

  const res = await fetch(`${API_BASE}/api/audio`, {
    method: "POST",
    body: formData,
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Audio upload failed: ${text}`);
  }

  return res.json();
}
