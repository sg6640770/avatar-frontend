const API_BASE = process.env.NEXT_PUBLIC_API_BASE as string;

export async function getLiveKitToken() {
  if (!API_BASE) {
    throw new Error("NEXT_PUBLIC_API_BASE is not defined");
  }

  const res = await fetch(`${API_BASE}/api/livekit/token`);

  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Failed to fetch LiveKit token: ${text}`);
  }

  return res.json();
}
